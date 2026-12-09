import { LitElement, css, html, nothing } from "lit";
import "~/components/period-picker";
import type { PeriodChangeEvent } from "~/components/period-picker";
import { missingValue, quantity } from "~/components/quantity";
import { userColor } from "~/design/color";
import { localize as t } from "~/i18n";
import { type Period, periodDuration, sortPeriods } from "~/design/period";
import { PERCENT } from "~/design/scale";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/actions";
import { readNumber } from "~/ha/entity";
import { type Quantity, formatEntity, formatQuantity } from "~/ha/format";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime } from "~/ha/time";
import { type WindConfig, parseConfig } from "./config";
import { windForm } from "./form";
import { type WindHistory, fetchWindHistory } from "./history";
import { SIZE, rose, roseStyles } from "./rose";
import { stubConfig } from "./stub";
import {
  DIRECTIONS,
  type Rose,
  beaufort,
  buildRose,
  defaultBands,
  sector,
  toMetersPerSecond,
} from "./wind";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
const RECENT = Temporal.Duration.from({ hours: 12 });
const DEFAULT_PERIODS: ReadonlySet<Period> = new Set(["1h", "24h"]);

export class WindCard extends LitElement {
  static properties = { period: { state: true }, history: { state: true } };
  declare period: Period;
  declare history?: WindHistory;

  private config!: WindConfig;
  private _hass?: HomeAssistant;
  private loadedAt: Temporal.Instant | null = null;
  // Only the newest request may set `history`.
  private request = 0;

  static getConfigForm(): ConfigForm {
    return windForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<WindConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    this.period = this.periods().at(-1)!;
    this.loadedAt = null;
    if (this._hass) void this.load();
    this.requestUpdate();
  }

  private periods(): Period[] {
    return sortPeriods(this.config.periods ?? DEFAULT_PERIODS);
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
    const age = this.loadedAt?.until(Temporal.Now.instant());
    if (!age || Temporal.Duration.compare(age, REFRESH) > 0) void this.load();
    const ids = [this.config.direction, this.config.speed, this.config.gust];
    const changed =
      !old ||
      old.locale !== hass.locale ||
      old.config !== hass.config ||
      old.themes !== hass.themes;
    if (changed || ids.some((id) => id && old.states[id] !== hass.states[id])) this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private async load(): Promise<void> {
    if (!this._hass) return;
    const request = ++this.request;
    this.loadedAt = Temporal.Now.instant();
    const history = await fetchWindHistory(
      this._hass,
      this.config,
      periodDuration(this.period),
    ).catch(() => undefined);
    if (request === this.request) this.history = history;
  }

  private select(ev: PeriodChangeEvent) {
    this.period = ev.period;
    this.history = undefined;
    this.loadedAt = null;
    void this.load();
  }

  private value(q: Quantity | null) {
    return q ? quantity(q) : missingValue(this._hass!);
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
    if (!hass) return nothing;
    const c = this.config;
    const unit = hass.states[c.speed]?.attributes.unit_of_measurement;
    const speed = readNumber(hass, c.speed);
    const gust = readNumber(hass, c.gust);
    const direction = readNumber(hass, c.direction);
    const bands = c.bands ? [...c.bands].sort((a, b) => a - b) : defaultBands(unit);
    const data: Rose | undefined = this.history
      ? buildRose(this.history.samples, bands)
      : undefined;
    const force = speed === null ? undefined : beaufort(toMetersPerSecond(speed, unit));
    const periods = this.periods();
    const peak = this.history?.peak;

    const color = c.color ? `--vitrine-wind-color: ${userColor(c.color)}` : "";
    return html`<ha-card style=${color}>
      <div class="header">
        <button class="now" @click=${() => moreInfo(this, c.speed)}>
          ${c.title ? html`<span class="title">${c.title}</span>` : nothing}
          <span class="value">${this.value(formatEntity(hass, c.speed))}</span>
          <span class="secondary">
            ${[
              direction === null
                ? undefined
                : t(`wind.direction.${DIRECTIONS[sector(direction)]!}`),
              force === undefined ? undefined : t(`wind.beaufort.${force}`),
            ]
              .filter((p) => p !== undefined)
              .join(" · ")}
          </span>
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
      </div>
      <div class="content">
        <button
          class="rose"
          aria-label=${hass.states[c.direction]?.attributes.friendly_name ?? t("editor.direction")}
          @click=${() => moreInfo(this, c.direction)}
        >
          <svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
            ${rose({
              data,
              current: direction ?? undefined,
              image: c.image,
              imageRotation: c.image_rotation ?? 0,
              labels: (["n", "e", "s", "w"] as const).map((d) => t(`wind.direction.${d}`)),
            })}
          </svg>
        </button>
        <dl>
          ${
            gust === null || !c.gust
              ? nothing
              : html`<div>
                  <dt>${t("wind.gust")}</dt>
                  <dd>
                    <button @click=${() => moreInfo(this, c.gust!)}>
                      ${this.value(formatEntity(hass, c.gust))}
                    </button>
                  </dd>
                </div>`
          }
          ${
            peak
              ? html`<div>
                  <dt>${t("wind.peak")}</dt>
                  <dd>${this.value(formatEntity(hass, c.gust ?? c.speed, peak.value))}</dd>
                  <dd class="when">${this.time(peak.time)}</dd>
                </div>`
              : nothing
          }
          ${
            data
              ? html`<div>
                  <dt>${t("wind.calm")}</dt>
                  <dd>${quantity(formatQuantity(hass, data.calm * 100, PERCENT))}</dd>
                </div>`
              : nothing
          }
        </dl>
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    roseStyles,
    css`
      :host {
        display: block;
        --vitrine-wind-color: var(--blue-color, #2196f3);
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
      .rose {
        justify-self: center;
        width: 100%;
        max-width: 320px;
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
