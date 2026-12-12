import { variant } from "~/schema";
import { DIRECTION, type DirectionConfig } from "./direction-layer";
import { SUN, type SunConfig } from "./sun-layer";
import { WIND, type WindConfig } from "./wind-layer";

export type { CompassLayer, LayerHeader, LayerHost, LayerStat } from "./layer";

// Every type of layer. Each one can be on the compass once, so the header and footer can name it.
export const KINDS = { wind: WIND, sun: SUN, direction: DIRECTION } as const;

export type LayerType = keyof typeof KINDS;

export const LAYER_TYPES = Object.keys(KINDS) as LayerType[];

export type LayerConfig = WindConfig | SunConfig | DirectionConfig;

export const layerSchema = variant({
  wind: WIND.shape,
  sun: SUN.shape,
  direction: DIRECTION.shape,
});

// A layer's footer value, like `wind.gust`.
export type StatRef = {
  [T in LayerType]: `${T}.${(typeof KINDS)[T]["stats"][number]}`;
}[LayerType];

export const STAT_REFS = LAYER_TYPES.flatMap((type) =>
  KINDS[type].stats.map((key) => `${type}.${key}` as StatRef),
);

export const statLayer = (ref: StatRef) => ref.slice(0, ref.indexOf(".")) as LayerType;

export const statKey = (ref: StatRef) => ref.slice(ref.indexOf(".") + 1);

export const statLabel = (ref: StatRef): string => {
  const kind = KINDS[statLayer(ref)] as { statLabel(key: string): string };
  return kind.statLabel(statKey(ref));
};
