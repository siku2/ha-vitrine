import { BEAUFORT_FORCES } from "~/design/wind";
import {
  cardConfig,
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
} from "~/ha/schema";

const WIND_LAYER = {
  direction: string(),
  speed: string(),
  gust: optional(string()),
  periods: optional(set(period())),
  // The Beaufort forces where the speed bands start. Below the first one is calm.
  bands: optional(set(oneOf(BEAUFORT_FORCES.slice(1)))),
  color: optional(string()),
};

const SUN_LAYER = {
  // Default: sun.sun
  entity: optional(string()),
  // Its condition icon stands for the sun while the sun is up.
  weather: optional(string()),
};

const PICTURE = {
  title: optional(string()),
  image: optional(string()),
  // Degrees the image is turned clockwise from north up.
  image_rotation: optional(number()),
};

const parse = cardConfig({
  ...PICTURE,
  layers: list(variant({ wind: WIND_LAYER, sun: SUN_LAYER })),
});

export type CompassConfig = ReturnType<typeof parse>;
export type LayerConfig = CompassConfig["layers"][number];
export type WindLayerConfig = Extract<LayerConfig, { type: "wind" }>;
export type SunLayerConfig = Extract<LayerConfig, { type: "sun" }>;

export const parseConfig = (config: unknown): CompassConfig => {
  const c = parse(config);
  // The rose fills the disc, so a second one would cover the first.
  expect(c.layers.filter((l) => l.type === "wind").length <= 1, "config.one_wind");
  return c;
};

export const LAYER_TYPES = ["wind", "sun"] as const;
export type LayerType = (typeof LAYER_TYPES)[number];

const editable = mapping({ layers: optional(list(mapping({ type: oneOf(LAYER_TYPES) }))) });

// The editor needs a list of known layer types. The card checks the rest.
export const checkEditable = (config: unknown): void => {
  editable.check(config, "");
};
