import { css, html, nothing } from "lit";
import { arcMarker } from "~/components/compass-marks";
import { Loader } from "~/components/loader";
import "~/components/period-picker";
import type { PeriodChangeEvent } from "~/components/period-picker";
import { missingValue, quantity, quantityText } from "~/components/quantity";
import {
  COMMON_PERIODS,
  type Period,
  formatPeriod,
  periodDuration,
  sortPeriods,
} from "~/design/period";
import { PERCENT } from "~/design/units";
import {
  BEAUFORT_FORCES,
  COMPASS_POINTS,
  beaufort,
  compassPoint,
  toMetersPerSecond,
} from "~/design/wind";
import { entityName, readNumber } from "~/ha/entity";
import { type Quantity, formatEntity, formatQuantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { type Field, field } from "~/ha/form";
import { formatWhen } from "~/ha/time";
import { localize as t, pageLanguage } from "~/i18n";
import { type Infer, color, mapping, oneOf, optional, period, set, string } from "~/schema";
import { type WindHistory, loadWindHistory, windPeak, windSpans } from "./wind-history";
import { bandColor, rose, roseStyles } from "./wind-rose";
import { DEFAULT_BANDS, type Rose, bandMinimums, buildRose, prevailing } from "./wind";
import type { CompassLayer, LayerHeader, LayerHost, LayerKind, LayerStat } from "./layer";
import { windStub } from "./wind-stub";

const SHAPE = {
  direction: string(),
  speed: string(),
  gust: optional(string()),
  periods: optional(set(period())),
  // The Beaufort forces where the speed bands start. Below the first one is calm.
  bands: optional(set(oneOf(BEAUFORT_FORCES.slice(1)))),
  color: optional(color()),
};

const schema = mapping(SHAPE);

export type WindConfig = { type: "wind" } & Infer<typeof schema>;

const STATS = ["speed", "direction", "gust", "peak", "calm"] as const;

type WindStat = (typeof STATS)[number];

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
    private readonly host: LayerHost,
    private config: WindConfig,
  ) {
    this.history = new Loader<WindHistory>(host, REFRESH);
    this.period = this.periods().at(-1)!;
  }

  name(): string {
    return t("layer.wind");
  }

  get entities() {
    const c = this.config;
    return [c.direction, c.speed, ...(c.gust ? [c.gust] : [])];
  }

  get target() {
    return this.config.direction;
  }

  get style() {
    return this.config.color ? `--vitrine-wind-color: ${this.config.color}` : "";
  }

  // Keeps the selected period while it is still configured, like when the editor applies a change.
  setConfig(config: WindConfig): void {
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

  private point(hass: HomeAssistant): string | undefined {
    const direction = readNumber(hass, this.config.direction);
    return direction === null ? undefined : t(`compass.${compassPoint(direction)}`);
  }

  private force(hass: HomeAssistant): string | undefined {
    const speed = readNumber(hass, this.config.speed);
    return speed === null
      ? undefined
      : t(`beaufort.${beaufort(toMetersPerSecond(speed, this.unit(hass)))}`);
  }

  header(hass: HomeAssistant): LayerHeader {
    return {
      entity: this.config.speed,
      value: this.value(hass, formatEntity(hass, this.config.speed)),
      secondary: [this.point(hass), this.force(hass)].filter((x) => x !== undefined),
    };
  }

  controls() {
    const periods = this.periods();
    if (periods.length < 2) return nothing;
    return html`<vitrine-period-picker
      .periods=${periods}
      selected=${this.period}
      @period-change=${this.select}
    ></vitrine-period-picker>`;
  }

  draw(hass: HomeAssistant, onImage: boolean) {
    const direction = readNumber(hass, this.config.direction);
    return html`${rose({
      data: this.derive(hass)?.rose ?? undefined,
      onImage,
      formatShare: (share) => this.share(hass, share),
    })}${direction === null ? nothing : arcMarker(direction, "wind-marker")}`;
  }

  marks(hass: HomeAssistant) {
    const direction = readNumber(hass, this.config.direction);
    return direction === null ? [] : [direction];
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
            ? `≥ ${format.format(min)}${unit ? ` ${unit}` : ""}`
            : `${format.format(min)}–${format.format(next)}`;
        return html`<li>
          <span class="swatch" style="background: ${bandColor(b, minimums.length)}"></span>${range}
        </li>`;
      })}
    </ul>`;
  }

  defaultStats() {
    return WIND.defaults(this.config);
  }

  stat(hass: HomeAssistant, key: WindStat): LayerStat | undefined {
    const c = this.config;
    const entity = (id: string, label: string, detail?: string): LayerStat => ({
      label,
      value: this.value(hass, formatEntity(hass, id)),
      entity: id,
      ...(detail ? { detail } : {}),
    });
    switch (key) {
      case "speed":
        return entity(c.speed, t("wind.speed"), this.force(hass));
      case "direction":
        return entity(c.direction, t("wind.direction"), this.point(hass));
      case "gust":
        return c.gust ? entity(c.gust, t("wind.gust")) : undefined;
      case "peak": {
        const peak = this.derive(hass)?.peak;
        return {
          label: t(c.gust ? "wind.peak_gust" : "wind.peak_speed"),
          value: peak
            ? this.value(hass, formatEntity(hass, c.gust ?? c.speed, peak.value))
            : missingValue(hass),
          ...(peak ? { detail: formatWhen(hass, peak.time) } : {}),
        };
      }
      case "calm": {
        const rose = this.derive(hass)?.rose;
        return {
          label: t("wind.calm"),
          value: rose ? this.share(hass, rose.calm) : missingValue(hass),
        };
      }
    }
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

const legendStyles = css`
  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 12px;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--ha-font-size-s);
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
    opacity: var(--vitrine-wind-opacity, 0.75);
  }
  .note {
    font-size: var(--ha-font-size-s);
    color: var(--vitrine-text-secondary);
  }
`;

const sensor = (deviceClass: string) => ({
  entity: { filter: { domain: "sensor", device_class: deviceClass } },
});

const form = (): Field[] => [
  field("direction", sensor("wind_direction"), "editor.direction"),
  field("speed", sensor("wind_speed"), "editor.speed"),
  field("gust", sensor("wind_speed"), "editor.gust"),
  field(
    "periods",
    {
      select: {
        multiple: true,
        mode: "list",
        options: COMMON_PERIODS.map((p) => ({ value: p, label: formatPeriod(p, pageLanguage()) })),
      },
    },
    "editor.periods",
    "editor.periods_helper",
  ),
  field(
    "bands",
    {
      select: {
        multiple: true,
        mode: "dropdown",
        options: BEAUFORT_FORCES.slice(1).map((f) => ({
          value: f,
          label: `${f} · ${t(`beaufort.${f}`)}`,
        })),
      },
    },
    "editor.bands",
    "editor.bands_helper",
  ),
  field("color", { ui_color: { default_color: "primary" } }, "editor.color"),
];

export const WIND: LayerKind<"wind", typeof SHAPE, WindStat> = {
  type: "wind",
  icon: "mdi:weather-windy",
  shape: SHAPE,
  stats: STATS,
  styles: css`
    :host {
      --vitrine-wind-color: var(--primary-color);
      --vitrine-wind-band-base: var(--vitrine-card-background);
    }
    .wind-marker {
      --vitrine-marker-color: var(--vitrine-text-secondary);
    }
    ${roseStyles}
    ${legendStyles}
  `,
  label: () => t("layer.wind"),
  statLabel: (key) => t(`wind.${key}`),
  available: (c) => STATS.filter((key) => key !== "gust" || c.gust),
  defaults: (c) => [...(c.gust ? (["gust"] as const) : []), "peak", "calm"],
  form,
  draft: (hass) => windStub(hass),
  describe: (hass, c) =>
    typeof c.direction === "string" ? (entityName(hass, c.direction) ?? c.direction) : "",
  create: (host, config) => new WindLayer(host, config as WindConfig),
};
