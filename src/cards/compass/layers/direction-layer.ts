import { css, html } from "lit";
import { badge, track } from "~/components/compass-marks";
import { Loader } from "~/components/loader";
import { missingValue, quantity } from "~/components/quantity";
import { COMMON_PERIODS, formatPeriod, periodDuration } from "~/design/period";
import { compassPoint } from "~/design/wind";
import { entityName } from "~/ha/entity";
import { type Field, field } from "~/ha/form";
import { formatEntity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { type Sample, fetchSamples } from "~/ha/history";
import { localize as t, pageLanguage } from "~/i18n";
import { type Infer, color, mapping, optional, period, string } from "~/schema";
import type { CompassLayer, LayerHeader, LayerHost, LayerKind, LayerStat } from "./layer";

const SHAPE = {
  // What the header and footer call this layer. Default: `direction`.
  id: optional(string()),
  // Its state is a bearing in degrees, clockwise from north.
  entity: string(),
  // Reads the bearing from this attribute instead of the state.
  attribute: optional(string()),
  name: optional(string()),
  icon: optional(string()),
  // Without `icon`, the marker shows the icon of this entity, like the moon phase from `sensor.moon`.
  icon_entity: optional(string()),
  color: optional(color()),
  // Draws where the bearing pointed over this period, from the state's history.
  track: optional(period()),
};

const schema = mapping(SHAPE);

export type DirectionConfig = { type: "direction" } & Infer<typeof schema>;

const STATS = ["bearing"] as const;

type DirectionStat = (typeof STATS)[number];

const REFRESH = Temporal.Duration.from({ minutes: 5 });

// About one point per five minutes is enough for a line along the ring.
const STEP = Temporal.Duration.from({ minutes: 5 });

// Any entity whose state or attribute is a bearing, like a vehicle heading or a satellite dish.
export class DirectionLayer implements CompassLayer<DirectionConfig> {
  private history: Loader<Sample[]>;
  private hass?: HomeAssistant;

  constructor(
    private readonly host: LayerHost,
    private config: DirectionConfig,
  ) {
    this.history = new Loader<Sample[]>(host, REFRESH);
  }

  setConfig(config: DirectionConfig): void {
    this.config = config;
    if (this.hass) this.sync(this.hass);
  }

  get entities() {
    const { entity, icon_entity } = this.config;
    return icon_entity ? [entity, icon_entity] : [entity];
  }

  get target() {
    return this.config.entity;
  }

  get style() {
    return this.config.color ? `--vitrine-direction-color: ${this.config.color}` : "";
  }

  sync(hass: HomeAssistant): void {
    this.hass = hass;
    const { entity, attribute, track: span } = this.config;
    // Attributes aren't in the long-term history, so only a state has a track.
    if (!span || attribute) return this.history.set(undefined);
    this.history.set({
      key: `${entity}|${span}`,
      load: () =>
        fetchSamples(hass, entity, Temporal.Now.instant().subtract(periodDuration(span)), STEP),
    });
  }

  dispose(): void {
    this.history.set(undefined);
    this.history.hostDisconnected();
    this.host.removeController(this.history);
  }

  private bearing(hass: HomeAssistant): number | null {
    const st = hass.states[this.config.entity];
    const raw = this.config.attribute ? st?.attributes[this.config.attribute] : st?.state;
    const v = typeof raw === "number" ? raw : typeof raw === "string" ? parseFloat(raw) : NaN;
    return Number.isFinite(v) ? ((v % 360) + 360) % 360 : null;
  }

  private value(hass: HomeAssistant): unknown {
    const st = hass.states[this.config.entity];
    if (!st || this.bearing(hass) === null) return missingValue(hass);
    if (this.config.attribute) return hass.formatEntityAttributeValue(st, this.config.attribute);
    const q = formatEntity(hass, this.config.entity);
    return q ? quantity(q) : missingValue(hass);
  }

  private point(hass: HomeAssistant): string | undefined {
    const b = this.bearing(hass);
    return b === null ? undefined : t(`compass.${compassPoint(b)}`);
  }

  name(hass: HomeAssistant): string {
    return entityName(hass, this.config.entity, this.config.name) ?? this.config.entity;
  }

  header(hass: HomeAssistant): LayerHeader {
    const point = this.point(hass);
    return {
      entity: this.config.entity,
      value: this.value(hass),
      secondary: point ? [point] : [],
    };
  }

  draw() {
    const samples = this.history.value ?? [];
    return track(
      samples.map(([, v]) => ({ bearing: ((v % 360) + 360) % 360, shown: true })),
      "direction-track",
    );
  }

  private iconState(hass: HomeAssistant) {
    const id = this.config.icon_entity;
    return id ? hass.states[id] : undefined;
  }

  // Without an icon, an arrow points the way.
  private icon(hass: HomeAssistant, bearing: number) {
    const { icon } = this.config;
    const st = this.iconState(hass);
    if (icon || st) return html`<ha-state-icon .stateObj=${st} .icon=${icon}></ha-state-icon>`;
    return html`<ha-icon icon="mdi:navigation" style="transform: rotate(${bearing}deg)"></ha-icon>`;
  }

  overlay(hass: HomeAssistant, lifted: (bearing: number) => boolean) {
    const b = this.bearing(hass);
    if (b === null) return undefined;
    return badge(b, this.icon(hass, b), { tone: "direction", lifted: lifted(b) });
  }

  covers(hass: HomeAssistant) {
    return this.bearing(hass) ?? undefined;
  }

  stat(hass: HomeAssistant, key: DirectionStat): LayerStat {
    const point = this.point(hass);
    return {
      label: key === "bearing" ? this.name(hass) : key,
      value: this.value(hass),
      entity: this.config.entity,
      ...(point ? { detail: point } : {}),
    };
  }

  defaultStats() {
    return DIRECTION.defaults(this.config);
  }

  // What the icon tells beyond the bearing, like the moon phase.
  private iconText(hass: HomeAssistant): string | undefined {
    const { entity, icon, icon_entity } = this.config;
    const st = this.iconState(hass);
    if (!st || icon || icon_entity === entity) return undefined;
    if (st.state === "unavailable" || st.state === "unknown") return undefined;
    return hass.formatEntityState(st);
  }

  summary(hass: HomeAssistant): string {
    const point = this.point(hass);
    const details = [point, this.iconText(hass)].filter((x) => x !== undefined);
    return details.length ? `${this.name(hass)}: ${details.join(", ")}` : this.name(hass);
  }
}

const form = (): Field[] => [
  field("entity", { entity: {} }, "editor.direction_entity", "editor.direction_entity_helper"),
  Object.assign(
    field("attribute", { attribute: {} }, "editor.attribute", "editor.attribute_helper"),
    {
      context: { filter_entity: "entity" },
    },
  ),
  field("name", { text: {} }, "editor.name"),
  // The icon picker shows the icon of `icon_entity` as the default.
  Object.assign(field("icon", { icon: {} }, "editor.icon"), {
    context: { icon_entity: "icon_entity" },
  }),
  field("icon_entity", { entity: {} }, "editor.icon_entity", "editor.icon_entity_helper"),
  field("color", { ui_color: { default_color: "primary" } }, "editor.color"),
  field(
    "track",
    {
      select: {
        mode: "dropdown",
        options: COMMON_PERIODS.map((p) => ({ value: p, label: formatPeriod(p, pageLanguage()) })),
      },
    },
    "editor.track",
    "editor.track_helper",
  ),
];

export const DIRECTION: LayerKind<"direction", typeof SHAPE, DirectionStat> = {
  type: "direction",
  icon: "mdi:compass-outline",
  repeatable: true,
  shape: SHAPE,
  stats: STATS,
  styles: css`
    :host {
      --vitrine-direction-color: var(--primary-color);
    }
    .direction-track {
      stroke: var(--vitrine-direction-color);
    }
    .badge.direction {
      --vitrine-badge-color: var(--vitrine-direction-color);
    }
  `,
  label: () => t("layer.direction"),
  statLabel: (key) => t(`direction.${key}`),
  available: () => STATS,
  defaults: () => ["bearing"],
  form,
  draft: () => ({ entity: "" }),
  revise: (before, after) => {
    const next = { ...after };
    // An old fixed icon would hide the new choice.
    if (after.icon_entity && after.icon_entity !== before.icon_entity) delete next.icon;
    if (before.entity === after.entity) return next;
    delete next.attribute;
    // An icon from the layer's own entity follows it.
    if (before.icon_entity === before.entity && after.icon_entity === before.icon_entity) {
      if (before.icon_entity && after.entity) next.icon_entity = after.entity;
      else delete next.icon_entity;
    }
    return next;
  },
  describe: (hass, c) => {
    if (typeof c.entity !== "string" || !c.entity) return "";
    return entityName(hass, c.entity, typeof c.name === "string" ? c.name : undefined) ?? c.entity;
  },
  create: (host, config) => new DirectionLayer(host, config as DirectionConfig),
};
