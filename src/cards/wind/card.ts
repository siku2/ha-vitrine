import { LitElement, css, html, nothing } from "lit";
import { SIZE, compass, compassStyles } from "~/components/compass";
import { Loader } from "~/components/loader";
import "~/components/period-picker";
import type { PeriodChangeEvent } from "~/components/period-picker";
import { missingValue, quantity, quantityText } from "~/components/quantity";
import { userColor } from "~/design/color";
import { type Period, periodDuration, sortPeriods } from "~/design/period";
import { PERCENT } from "~/design/scale";
import { tokens } from "~/design/tokens";
import { COMPASS_POINTS, beaufort, compassPoint, toMetersPerSecond } from "~/design/wind";
import { moreInfo } from "~/ha/actions";
import { entityName, readNumber } from "~/ha/entity";
import { type Quantity, formatEntity, formatQuantity } from "~/ha/format";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type WindConfig, parseConfig } from "./config";
import { windForm } from "./form";
import { type WindHistory, loadWindHistory, windPeak, windSpans } from "./history";
import { bandColor, rose, roseStyles } from "./rose";
import { stubConfig } from "./stub";
import { DEFAULT_BANDS, type Rose, bandMinimums, buildRose, prevailing } from "./wind";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
const RECENT = Temporal.Duration.from({ hours: 12 });
const DEFAULT_PERIODS: readonly Period[] = ["1h", "24h"];

interface Derived {
  rose: Rose | null;
  peak: ReturnType<typeof windPeak>;
}

export class WindCard extends LitElement {
  static properties = { period: { state: true } };
  declare period: Period;

  private config?: WindConfig;
  private _hass?: HomeAssistant;
  private history = new Loader<WindHistory>(this, REFRESH);
  private derived?: { history: WindHistory; minimums: string } & Derived;

  static getConfigForm(): ConfigForm {
    return windForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<WindConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    // Keeps the selected period while it is still configured, like when the editor applies a change.
    const periods = this.periods();
    if (!periods.includes(this.period)) this.period = periods.at(-1)!;
    this.sync();
  }

  private periods(): Period[] {
    return sortPeriods(this.config?.periods ?? DEFAULT_PERIODS);
  }

  getCardSize(): number {
    return 5;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    const c = this.config;
    const ids = c ? [c.direction, c.speed, c.gust] : [];
    const changed =
      !old ||
      old.locale !== hass.locale ||
      old.config !== hass.config ||
      old.themes !== hass.themes ||
      ids.some((id) => id && old.states[id] !== hass.states[id]);
    if (changed) this.sync();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private sync(): void {
    const c = this.config;
    if (!c || !this._hass) return;
    const period = this.period;
    this.history.set({
      key: [c.direction, c.speed, c.gust, period].join("|"),
      load: (previous) => loadWindHistory(this._hass!, c, periodDuration(period), previous),
    });
    this.requestUpdate();
  }

  private select(ev: PeriodChangeEvent) {
    this.period = ev.period;
    this.sync();
  }

  // Goes through every reading, so only when the data or the bands change.
  private derive(history: WindHistory, minimums: number[]): Derived {
    const key = minimums.join();
    const d = this.derived;
    if (d?.history === history && d.minimums === key) return d;
    this.derived = {
      history,
      minimums: key,
      rose: buildRose(windSpans(history), minimums),
      peak: windPeak(history),
    };
    return this.derived;
  }

  private value(q: Quantity | null) {
    return q ? quantity(q) : missingValue(this._hass!);
  }

  private share(hass: HomeAssistant, share: number): string {
    return quantityText(formatQuantity(hass, share * 100, PERCENT));
  }

  private time(at: Temporal.Instant) {
    const recent = Temporal.Duration.compare(at.until(Temporal.Now.instant()), RECENT) < 0;
    return formatTime(this._hass!, at, {
      ...(recent ? {} : { weekday: "short" }),
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c) return nothing;
    const unit = hass.states[c.speed]?.attributes.unit_of_measurement;
    const minimums = bandMinimums(c.bands ?? DEFAULT_BANDS, unit);
    const history = this.history.value;
    const derived = history && this.derive(history, minimums);
    const data = derived?.rose ?? null;
    const color = c.color ? `--vitrine-wind-color: ${userColor(c.color)}` : "";
    return html`<ha-card style=${color}>
      ${this.renderHeader(hass, c, unit)}
      <div class="content">
        <div class="chart">
          ${this.renderRose(hass, c, data)}
          ${data ? this.renderLegend(hass, minimums, unit) : nothing}
          ${!data && (this.history.failed || history) ? html`<div class="note">${t("wind.no_history")}</div>` : nothing}
        </div>
        ${this.renderStats(hass, c, derived?.peak, data)}
      </div>
    </ha-card>`;
  }

  private renderHeader(hass: HomeAssistant, c: WindConfig, unit: string | undefined) {
    const speed = readNumber(hass, c.speed);
    const direction = readNumber(hass, c.direction);
    const secondary = [
      direction === null ? undefined : t(`compass.${compassPoint(direction)}`),
      speed === null ? undefined : t(`beaufort.${beaufort(toMetersPerSecond(speed, unit))}`),
    ].filter((p) => p !== undefined);
    const periods = this.periods();
    return html`<div class="header">
      <button class="now" @click=${() => moreInfo(this, c.speed)}>
        ${c.title ? html`<span class="title">${c.title}</span>` : nothing}
        <span class="value">${this.value(formatEntity(hass, c.speed))}</span>
        <span class="secondary">${secondary.join(" · ")}</span>
      </button>
      ${
        periods.length > 1
          ? html`<vitrine-period-picker
              .periods=${periods}
              selected=${this.period}
              @period-change=${this.select}
            ></vitrine-period-picker>`
          : nothing
      }
    </div>`;
  }

  private renderRose(hass: HomeAssistant, c: WindConfig, data: Rose | null) {
    const name = entityName(hass, c.direction) ?? t("editor.direction");
    const direction = readNumber(hass, c.direction);
    return html`<button
      class="rose"
      aria-label=${data ? `${name}. ${this.summary(hass, data)}` : name}
      @click=${() => moreInfo(this, c.direction)}
    >
      <svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
        ${compass({
          image: c.image,
          imageRotation: c.image_rotation ?? 0,
          labels: (["n", "e", "s", "w"] as const).map((d) => t(`compass.${d}`)),
          layers: rose({
            data: data ?? undefined,
            current: direction ?? undefined,
            onImage: !!c.image,
            formatShare: (share) => this.share(hass, share),
          }),
        })}
      </svg>
    </button>`;
  }

  private summary(hass: HomeAssistant, data: Rose): string {
    const calm = this.share(hass, data.calm);
    const sector = prevailing(data);
    if (sector === null) return t("wind.summary_calm", { calm });
    return t("wind.summary", { direction: t(`compass.${COMPASS_POINTS[sector]!}`), calm });
  }

  // The speed range of each band, in the sensor's unit.
  private renderLegend(hass: HomeAssistant, minimums: number[], unit: string | undefined) {
    const format = new Intl.NumberFormat(hass.locale.language, { maximumSignificantDigits: 2 });
    return html`<ul class="legend" aria-hidden="true">
      ${minimums.map((min, b) => {
        const next = minimums[b + 1];
        const range =
          next === undefined
            ? `≥ ${format.format(min)}`
            : `${format.format(min)}–${format.format(next)}`;
        return html`<li>
          <span class="swatch" style="background: ${bandColor(b, minimums.length)}"></span>${range}
        </li>`;
      })}
      ${unit ? html`<li>${unit}</li>` : nothing}
    </ul>`;
  }

  private renderStats(
    hass: HomeAssistant,
    c: WindConfig,
    peak: Derived["peak"],
    data: Rose | null,
  ) {
    return html`<dl>
      ${
        c.gust && readNumber(hass, c.gust) !== null
          ? html`<div>
              <dt>${t("wind.gust")}</dt>
              <dd>
                <button @click=${() => moreInfo(this, c.gust!)}>
                  ${this.value(formatEntity(hass, c.gust))}
                </button>
              </dd>
            </div>`
          : nothing
      }
      ${
        peak
          ? html`<div>
              <dt>${t(c.gust ? "wind.peak_gust" : "wind.peak_speed")}</dt>
              <dd>${this.value(formatEntity(hass, c.gust ?? c.speed, peak.value))}</dd>
              <dd class="when">${this.time(peak.time)}</dd>
            </div>`
          : nothing
      }
      ${
        data
          ? html`<div>
              <dt>${t("wind.calm")}</dt>
              <dd>${this.share(hass, data.calm)}</dd>
            </div>`
          : nothing
      }
    </dl>`;
  }

  static styles = [
    tokens,
    compassStyles,
    roseStyles,
    css`
      :host {
        display: block;
        --vitrine-wind-color: var(--blue-color, #2196f3);
        --vitrine-wind-band-base: var(--card-background-color, white);
      }
      ha-card {
        padding: var(--vitrine-spacing);
        container-type: inline-size;
      }
      button {
        font: inherit;
        color: inherit;
        background: none;
        border: none;
        padding: 0;
        text-align: inherit;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 2px solid var(--vitrine-focus);
        outline-offset: 2px;
        border-radius: 4px;
      }
      .header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .now {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .title {
        font-size: 14px;
        color: var(--vitrine-text-secondary);
      }
      .value {
        font-size: 28px;
        line-height: 1.2;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text);
        white-space: nowrap;
      }
      .unit {
        font-size: 0.6em;
        color: var(--vitrine-text-secondary);
        font-weight: 400;
      }
      .secondary {
        font-size: 14px;
        color: var(--vitrine-text-secondary);
      }
      .content {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px 16px;
        align-items: center;
      }
      .chart {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      .rose {
        width: 100%;
        max-width: 320px;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 4px 12px;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 12px;
        color: var(--vitrine-text-secondary);
      }
      .legend li {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .swatch {
        width: 10px;
        height: 10px;
        border-radius: 2px;
      }
      .note {
        font-size: 12px;
        color: var(--vitrine-text-secondary);
      }
      .rose svg {
        display: block;
      }
      dl {
        margin: 0;
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
        gap: 16px;
        padding-top: 12px;
        border-top: 1px solid var(--vitrine-divider);
        align-items: start;
      }
      dl div {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      dt {
        font-size: 12px;
        color: var(--vitrine-text-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      dd {
        margin: 0;
        font-size: 16px;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text);
        white-space: nowrap;
      }
      dd .unit {
        font-size: 12px;
      }
      dd.when {
        font-size: 12px;
        font-weight: 400;
        color: var(--vitrine-text-secondary);
      }
      @container (min-width: 480px) {
        .content {
          grid-template-columns: minmax(0, 1fr) auto;
        }
        dl {
          grid-auto-flow: row;
          padding: 0 0 0 16px;
          border-top: none;
          border-left: 1px solid var(--vitrine-divider);
        }
      }
    `,
  ];
}
