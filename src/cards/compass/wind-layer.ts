import { type ReactiveControllerHost, css, html, nothing } from "lit";
import { Loader } from "~/components/loader";
import "~/components/period-picker";
import type { PeriodChangeEvent } from "~/components/period-picker";
import { missingValue, quantity, quantityText } from "~/components/quantity";
import { userColor } from "~/design/color";
import { type Period, periodDuration, sortPeriods } from "~/design/period";
import { PERCENT } from "~/design/scale";
import { COMPASS_POINTS, beaufort, compassPoint, toMetersPerSecond } from "~/design/wind";
import { entityName, readNumber } from "~/ha/entity";
import { type Quantity, formatEntity, formatQuantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { type WindHistory, loadWindHistory, windPeak, windSpans } from "./wind-history";
import { bandColor, rose } from "./wind-rose";
import { DEFAULT_BANDS, type Rose, bandMinimums, buildRose, prevailing } from "./wind";
import type { WindLayerConfig } from "./config";
import type { CompassLayer, LayerHeader, LayerStat } from "./layer";
import { formatWhen } from "./when";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
const DEFAULT_PERIODS: readonly Period[] = ["1h", "24h"];

interface Derived {
  rose: Rose | null;
  peak: ReturnType<typeof windPeak>;
}

// The wind rose of a recent period, with the current direction on the ring.
export class WindLayer implements CompassLayer {
  private history: Loader<WindHistory>;
  private period: Period;
  private hass?: HomeAssistant;
  private derived?: { history: WindHistory; minimums: string } & Derived;

  constructor(
    private readonly host: ReactiveControllerHost & HTMLElement,
    private config: WindLayerConfig,
  ) {
    this.history = new Loader<WindHistory>(host, REFRESH);
    this.period = this.periods().at(-1)!;
  }

  get entities() {
    const c = this.config;
    return [c.direction, c.speed, ...(c.gust ? [c.gust] : [])];
  }

  get target() {
    return this.config.direction;
  }

  get style() {
    return this.config.color ? `--vitrine-wind-color: ${userColor(this.config.color)}` : "";
  }

  // Keeps the selected period while it is still configured, like when the editor applies a change.
  setConfig(config: WindLayerConfig): void {
    this.config = config;
    const periods = this.periods();
    if (!periods.includes(this.period)) this.period = periods.at(-1)!;
    if (this.hass) this.sync(this.hass);
  }

  sync(hass: HomeAssistant): void {
    this.hass = hass;
    const c = this.config;
    const period = this.period;
    this.history.set({
      key: [c.direction, c.speed, c.gust, period].join("|"),
      load: (previous) => loadWindHistory(this.hass!, c, periodDuration(period), previous),
    });
  }

  dispose(): void {
    this.history.set(undefined);
    this.history.hostDisconnected();
    this.host.removeController(this.history);
  }

  private periods(): Period[] {
    return sortPeriods(this.config.periods ?? DEFAULT_PERIODS);
  }

  private select = (ev: PeriodChangeEvent) => {
    this.period = ev.period;
    if (this.hass) this.sync(this.hass);
    this.host.requestUpdate();
  };

  private unit(hass: HomeAssistant) {
    return hass.states[this.config.speed]?.attributes.unit_of_measurement;
  }

  private minimums(hass: HomeAssistant) {
    return bandMinimums(this.config.bands ?? DEFAULT_BANDS, this.unit(hass));
  }

  // Goes through every reading, so only when the data or the bands change.
  private derive(hass: HomeAssistant): Derived | undefined {
    const history = this.history.value;
    if (!history) return undefined;
    const minimums = this.minimums(hass);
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

  private value(hass: HomeAssistant, q: Quantity | null) {
    return q ? quantity(q) : missingValue(hass);
  }

  private share(hass: HomeAssistant, share: number): string {
    return quantityText(formatQuantity(hass, share * 100, PERCENT));
  }

  header(hass: HomeAssistant): LayerHeader {
    const c = this.config;
    const speed = readNumber(hass, c.speed);
    const direction = readNumber(hass, c.direction);
    const periods = this.periods();
    return {
      entity: c.speed,
      value: this.value(hass, formatEntity(hass, c.speed)),
      secondary: [
        ...(direction === null ? [] : [t(`compass.${compassPoint(direction)}`)]),
        ...(speed === null
          ? []
          : [t(`beaufort.${beaufort(toMetersPerSecond(speed, this.unit(hass)))}`)]),
      ],
      controls:
        periods.length > 1
          ? html`<vitrine-period-picker
              .periods=${periods}
              selected=${this.period}
              @period-change=${this.select}
            ></vitrine-period-picker>`
          : nothing,
    };
  }

  draw(hass: HomeAssistant, onImage: boolean) {
    const direction = readNumber(hass, this.config.direction);
    return rose({
      data: this.derive(hass)?.rose ?? undefined,
      current: direction ?? undefined,
      onImage,
      formatShare: (share) => this.share(hass, share),
    });
  }

  // The speed range of each band, in the sensor's unit, or why there is no rose.
  below(hass: HomeAssistant) {
    const data = this.derive(hass)?.rose;
    if (!data) {
      const tried = this.history.failed || this.history.value;
      return tried ? html`<div class="note">${t("wind.no_history")}</div>` : nothing;
    }
    const minimums = this.minimums(hass);
    const unit = this.unit(hass);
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

  stats(hass: HomeAssistant): LayerStat[] {
    const c = this.config;
    const derived = this.derive(hass);
    const out: LayerStat[] = [];
    if (c.gust && readNumber(hass, c.gust) !== null) {
      out.push({
        label: t("wind.gust"),
        value: this.value(hass, formatEntity(hass, c.gust)),
        entity: c.gust,
      });
    }
    if (derived?.peak) {
      out.push({
        label: t(c.gust ? "wind.peak_gust" : "wind.peak_speed"),
        value: this.value(hass, formatEntity(hass, c.gust ?? c.speed, derived.peak.value)),
        when: formatWhen(hass, derived.peak.time),
      });
    }
    if (derived?.rose) {
      out.push({ label: t("wind.calm"), value: this.share(hass, derived.rose.calm) });
    }
    return out;
  }

  summary(hass: HomeAssistant): string {
    const name = entityName(hass, this.config.direction) ?? t("editor.direction");
    const data = this.derive(hass)?.rose;
    if (!data) return name;
    const calm = this.share(hass, data.calm);
    const sector = prevailing(data);
    const text =
      sector === null
        ? t("wind.summary_calm", { calm })
        : t("wind.summary", { direction: t(`compass.${COMPASS_POINTS[sector]!}`), calm });
    return `${name}. ${text}`;
  }
}

export const windLayerStyles = css`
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
`;
