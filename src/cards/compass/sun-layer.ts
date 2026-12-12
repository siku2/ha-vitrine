import { sunIcon, sunPath } from "~/components/compass-sun";
import { missingValue } from "~/components/quantity";
import { type SunPosition, sunPath as computePath } from "~/design/sun";
import { compassPoint } from "~/design/wind";
import { entityName } from "~/ha/entity";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import type { SunLayerConfig, SunStat } from "./config";
import type { CompassLayer, LayerHeader, LayerStat } from "./layer";
import { formatWhen } from "./when";

const SUN = "sun.sun";

const instant = (value: unknown): Temporal.Instant | undefined => {
  if (typeof value !== "string") return undefined;
  try {
    return Temporal.Instant.from(value);
  } catch {
    return undefined;
  }
};

// The sun's position from HA, and its path over the day on the ring.
export class SunLayer implements CompassLayer {
  // The path only changes over the day, so it is computed again every few minutes.
  private path?: { at: number; key: string; points: SunPosition[] };

  readonly name = t("layer.sun");

  constructor(private config: SunLayerConfig) {}

  setConfig(config: SunLayerConfig): void {
    this.config = config;
  }

  private get entity() {
    return this.config.entity ?? SUN;
  }

  get entities() {
    return [this.entity, ...(this.config.weather ? [this.config.weather] : [])];
  }

  get target() {
    return this.entity;
  }

  private now(hass: HomeAssistant): SunPosition | undefined {
    const a = hass.states[this.entity]?.attributes;
    const azimuth = a?.azimuth;
    const elevation = a?.elevation;
    if (typeof azimuth !== "number" || typeof elevation !== "number") return undefined;
    return { azimuth, elevation };
  }

  private points(hass: HomeAssistant): SunPosition[] {
    const { latitude, longitude } = hass.config;
    const key = `${latitude},${longitude}`;
    const now = Temporal.Now.instant().epochMilliseconds;
    const p = this.path;
    if (p?.key === key && now - p.at < 5 * 60_000) return p.points;
    const points = computePath(Temporal.Now.instant(), { latitude, longitude });
    this.path = { at: now, key, points };
    return points;
  }

  private attribute(hass: HomeAssistant, name: "elevation" | "azimuth"): string | undefined {
    const st = hass.states[this.entity];
    if (typeof st?.attributes[name] !== "number") return undefined;
    return hass.formatEntityAttributeValue(st, name);
  }

  private elevation(hass: HomeAssistant): string | undefined {
    return this.attribute(hass, "elevation");
  }

  private time(hass: HomeAssistant, key: "sunrise" | "sunset") {
    const a = hass.states[this.entity]?.attributes;
    return instant(key === "sunrise" ? a?.next_rising : a?.next_setting);
  }

  // The next sunrise and sunset, the sooner one first.
  private times(hass: HomeAssistant) {
    return (["sunrise", "sunset"] as const)
      .flatMap((key) => {
        const at = this.time(hass, key);
        return at ? [{ key, label: t(`sun.${key}`), at }] : [];
      })
      .sort((x, y) => Temporal.Instant.compare(x.at, y.at));
  }

  header(hass: HomeAssistant): LayerHeader {
    const now = this.now(hass);
    const next = this.times(hass)[0];
    return {
      entity: this.entity,
      value: this.elevation(hass) ?? missingValue(hass),
      secondary: [
        ...(now ? [t(`compass.${compassPoint(now.azimuth)}`)] : []),
        ...(next ? [`${next.label} ${formatWhen(hass, next.at)}`] : []),
      ],
    };
  }

  draw(hass: HomeAssistant) {
    return sunPath(this.points(hass));
  }

  overlay(hass: HomeAssistant) {
    const now = this.now(hass);
    if (!now) return undefined;
    const weather = this.config.weather ? hass.states[this.config.weather] : undefined;
    return sunIcon({ hass, now, ...(weather ? { weather } : {}) });
  }

  covers(hass: HomeAssistant) {
    return this.now(hass)?.azimuth;
  }

  defaultStats(hass: HomeAssistant): SunStat[] {
    const times = this.times(hass).map((x) => x.key);
    return times.length > 0 ? times : ["sunrise", "sunset"];
  }

  stat(hass: HomeAssistant, key: SunStat): LayerStat {
    const now = this.now(hass);
    const point = now ? t(`compass.${compassPoint(now.azimuth)}`) : undefined;
    if (key === "elevation" || key === "azimuth") {
      return {
        label: t(`sun.${key}`),
        value: this.attribute(hass, key) ?? missingValue(hass),
        entity: this.entity,
        ...(key === "azimuth" && point ? { detail: point } : {}),
      };
    }
    const at = this.time(hass, key);
    return {
      label: t(`sun.${key}`),
      value: at ? formatWhen(hass, at) : missingValue(hass),
      entity: this.entity,
    };
  }

  summary(hass: HomeAssistant): string {
    const now = this.now(hass);
    const elevation = this.elevation(hass);
    if (!now || !elevation) return entityName(hass, this.entity) ?? this.entity;
    return t("sun.summary", { direction: t(`compass.${compassPoint(now.azimuth)}`), elevation });
  }
}
