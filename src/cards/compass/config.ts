import { BEAUFORT_FORCES } from "~/design/wind";
import {
  type Schema,
  boolean,
  cardConfig,
  color,
  expect,
  list,
  mapping,
  number,
  oneOf,
  optional,
  period,
  set,
  string,
  variant,
} from "~/schema";

const WIND_LAYER = {
  direction: string(),
  speed: string(),
  gust: optional(string()),
  periods: optional(set(period())),
  // The Beaufort forces where the speed bands start. Below the first one is calm.
  bands: optional(set(oneOf(BEAUFORT_FORCES.slice(1)))),
  color: optional(color()),
  legend: optional(boolean()),
};

const SUN_LAYER = {
  // Default: sun.sun
  entity: optional(string()),
  // Its condition icon stands for the sun while the sun is up.
  weather: optional(string()),
};

export const LAYER_TYPES = ["wind", "sun"] as const;
export type LayerType = (typeof LAYER_TYPES)[number];

// The values each layer can add to the footer.
export const LAYER_STATS = {
  wind: ["speed", "direction", "gust", "peak", "calm"],
  sun: ["elevation", "azimuth", "sunrise", "sunset"],
} as const satisfies Record<LayerType, readonly string[]>;

export type WindStat = (typeof LAYER_STATS.wind)[number];
export type SunStat = (typeof LAYER_STATS.sun)[number];
export type StatRef = { [T in LayerType]: `${T}.${(typeof LAYER_STATS)[T][number]}` }[LayerType];

export const STAT_REFS = LAYER_TYPES.flatMap((type) =>
  LAYER_STATS[type].map((key) => `${type}.${key}` as StatRef),
);

const ENTITY_ITEM = mapping({ entity: string(), name: optional(string()) });

export type EntityItem = { entity: string; name?: string };
export type FooterItem = StatRef | EntityItem;

// A layer's value like `wind.gust`, or any entity.
const footerItem: Schema<FooterItem> = {
  check: (value, option) =>
    typeof value === "string"
      ? oneOf(STAT_REFS).check(value, option)
      : ENTITY_ITEM.check(value, option),
};

const footer = list(footerItem);

// `none` hides the footer. An empty list would fall back to the defaults, like a cleared form field.
const footerList: Schema<FooterItem[] | "none"> = {
  check: (value, option) => (value === "none" ? "none" : footer.check(value, option)),
};

const parse = cardConfig({
  name: optional(string()),
  // The layer whose value is in the header. Default: the first layer.
  header: optional(oneOf([...LAYER_TYPES, "none"])),
  // Default: each layer's usual values.
  footer: optional(footerList),
  image: optional(string()),
  // Degrees the image is turned clockwise from north up.
  image_rotation: optional(number({ min: 0, max: 359 })),
  layers: list(variant({ wind: WIND_LAYER, sun: SUN_LAYER })),
});

export type CompassConfig = ReturnType<typeof parse>;
export type LayerConfig = CompassConfig["layers"][number];
export type WindLayerConfig = Extract<LayerConfig, { type: "wind" }>;
export type SunLayerConfig = Extract<LayerConfig, { type: "sun" }>;

// What the footer shows without a `footer` option. The sun puts the sooner event first, which the card knows at runtime.
export const defaultFooter = (layers: readonly { type: LayerType; gust?: unknown }[]): StatRef[] =>
  layers.flatMap((l): StatRef[] =>
    l.type === "wind"
      ? [...(l.gust ? (["wind.gust"] as const) : []), "wind.peak", "wind.calm"]
      : ["sun.sunrise", "sun.sunset"],
  );

export const statLayer = (ref: StatRef) => ref.slice(0, ref.indexOf(".")) as LayerType;

export const parseConfig = (config: unknown): CompassConfig => {
  const c = parse(config);
  const types = c.layers.map((l) => l.type);
  // Each layer type stands for one thing around the house. Header and footer name layers by type.
  for (const layer of LAYER_TYPES)
    expect(types.filter((t) => t === layer).length <= 1, "config.one_layer", { layer });
  if (c.header && c.header !== "none")
    expect(types.includes(c.header), "config.no_layer", { option: "header", layer: c.header });
  if (c.footer !== "none")
    c.footer?.forEach((item, i) => {
      if (typeof item !== "string") return;
      const layer = statLayer(item);
      expect(types.includes(layer), "config.no_layer", { option: `footer[${i}]`, layer });
    });
  return c;
};

// The editor needs known layer types and footer items. The card checks the rest.
// Entity items may still lack their entity while the user picks one.
const draftItem: Schema<unknown> = {
  check: (value, option) =>
    typeof value === "string"
      ? oneOf(STAT_REFS).check(value, option)
      : mapping({ entity: optional(string()), name: optional(string()) }).check(value, option),
};

const layerType: Schema<unknown> = {
  check: (value, option) =>
    oneOf(LAYER_TYPES).check((value as { type?: unknown } | null)?.type, `${option}.type`),
};

export const checkEditable = (config: unknown): void => {
  const { layers, footer } = (config ?? {}) as { layers?: unknown; footer?: unknown };
  if (layers !== undefined) list(layerType).check(layers, "layers");
  if (footer !== undefined && footer !== "none") list(draftItem).check(footer, "footer");
};
