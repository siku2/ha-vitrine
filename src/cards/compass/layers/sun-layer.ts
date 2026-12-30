import { css, html } from "lit";
import { badge, track } from "~/components/compass-marks";
import { missingValue } from "~/components/quantity";
import { HORIZON, type SunPosition, sunPath } from "~/design/sun";
import { compassPoint } from "~/design/wind";
import { entityName } from "~/ha/entity";
import type { HomeAssistant } from "~/ha/hass";
import { type Field, field } from "~/ha/form";
import { formatWhen } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type Infer, mapping, optional, string } from "~/schema";
import type { CompassLayer, LayerHeader, LayerKind, LayerStat } from "./layer";

const SHAPE = {
  // Default: sun.sun
  entity: optional(string()),
  // Its condition icon stands for the sun while the sun is up.
  weather: optional(string()),
};

const schema = mapping(SHAPE);

export type SunConfig = { type: "sun" } & Infer<typeof schema>;

const STATS = ["elevation", "azimuth", "sunrise", "sunset"] as const;

type SunStat = (typeof STATS)[number];

// Full strength from this elevation up. Lower, the sun fades toward the horizon.
const BRIGHT = 10;

// Conditions where the sun shows. The others draw the icon in the cloud color.
const SUNNY = new Set(["sunny", "partlycloudy", "windy", "windy-variant"]);

const SUN_ENTITY = "sun.sun";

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

  constructor(private config: SunConfig) {}

  name(): string {
    return t("layer.sun");
  }

  setConfig(config: SunConfig): void {
    this.config = config;
  }

  private get entity() {
    return this.config.entity ?? SUN_ENTITY;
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
    const points = sunPath(Temporal.Now.instant(), { latitude, longitude });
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
    const points = this.points(hass).map((p) => ({
      bearing: p.azimuth,
      shown: p.elevation >= HORIZON,
    }));
    return track(points, "sun-path");
  }

  // The sun while it is up, fading toward the horizon. With a weather entity, its icon stands for the sun.
  // At night, a small muted sun marks where it is below the horizon.
  overlay(hass: HomeAssistant, lifted: (bearing: number) => boolean) {
    const now = this.now(hass);
    if (!now) return undefined;
    if (now.elevation < HORIZON)
      return badge(now.azimuth, html`<ha-icon icon="mdi:weather-sunny"></ha-icon>`, {
        tone: "night",
        small: true,
        lifted: lifted(now.azimuth),
      });
    const weather = this.config.weather ? hass.states[this.config.weather] : undefined;
    const strength = 0.55 + 0.45 * Math.min(1, Math.max(0, now.elevation) / BRIGHT);
    return badge(
      now.azimuth,
      weather
        ? html`<ha-state-icon .stateObj=${weather}></ha-state-icon>`
        : html`<ha-icon icon="mdi:weather-sunny"></ha-icon>`,
      {
        tone: weather && !SUNNY.has(weather.state) ? "sun clouded" : "sun",
        opacity: strength,
        lifted: lifted(now.azimuth),
      },
    );
  }

  covers(hass: HomeAssistant) {
    return this.now(hass)?.azimuth;
  }

  // The sooner of sunrise and sunset first.
  defaultStats(hass: HomeAssistant): SunStat[] {
    const order: readonly SunStat[] = this.times(hass).map((x) => x.key);
    const rank = (k: SunStat) => {
      const i = order.indexOf(k);
      return i < 0 ? order.length : i;
    };
    return [...SUN.defaults(this.config)].sort((a, b) => rank(a) - rank(b));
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

const form = (): Field[] => [
  field("entity", { entity: { filter: { domain: "sun" } } }, "editor.sun", "editor.sun_helper"),
  field(
    "weather",
    { entity: { filter: { domain: "weather" } } },
    "editor.weather",
    "editor.weather_helper",
  ),
];

export const SUN: LayerKind<"sun", typeof SHAPE, SunStat> = {
  type: "sun",
  icon: "mdi:weather-sunny",
  shape: SHAPE,
  stats: STATS,
  styles: css`
    :host {
      --vitrine-sun-color: var(--amber-color);
      --vitrine-night-color: var(--blue-grey-color);
    }
    .sun-path {
      stroke: var(--vitrine-sun-color);
    }
    .badge.sun {
      --vitrine-badge-color: var(--vitrine-sun-color);
    }
    .badge.clouded {
      --vitrine-badge-color: var(--vitrine-text-secondary);
    }
    .badge.night {
      --vitrine-badge-color: var(--vitrine-night-color);
    }
  `,
  label: () => t("layer.sun"),
  statLabel: (key) => t(`sun.${key}`),
  available: () => STATS,
  defaults: () => ["sunrise", "sunset"],
  form,
  draft: () => ({}),
  describe: (hass, c) =>
    typeof c.weather === "string" ? (entityName(hass, c.weather) ?? c.weather) : "",
  create: (_host, config) => new SunLayer(config as SunConfig),
};
