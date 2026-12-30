import { variant } from "~/schema";
import { DIRECTION, type DirectionConfig } from "./direction-layer";
import { SUN, type SunConfig } from "./sun-layer";
import { WIND, type WindConfig } from "./wind-layer";

export type { CompassLayer, LayerHeader, LayerHost, LayerStat } from "./layer";

// Every type of layer.
export const KINDS = { wind: WIND, sun: SUN, direction: DIRECTION } as const;

export type LayerType = keyof typeof KINDS;

export const LAYER_TYPES = Object.keys(KINDS) as LayerType[];

export type LayerConfig = WindConfig | SunConfig | DirectionConfig;

export const layerSchema = variant({
  wind: WIND.shape,
  sun: SUN.shape,
  direction: DIRECTION.shape,
});

// The header and footer refer to a layer by its `id`, or by its type if it has none.
export const layerId = (layer: { type: LayerType; id?: unknown }): string =>
  typeof layer.id === "string" && layer.id ? layer.id : layer.type;

// Other layers can't take these as their `id`. `none` hides the header.
export const isReserved = (id: string, type: LayerType): boolean =>
  id === "none" || (id !== type && Object.hasOwn(KINDS, id));

// An `id` for a new layer that none of `taken` has. Undefined when the type is enough.
export const freeId = (type: LayerType, taken: readonly string[]): string | undefined => {
  if (!taken.includes(type)) return undefined;
  let n = 2;
  while (taken.includes(`${type}_${n}`)) n++;
  return `${type}_${n}`;
};

// Footer values join the layer's ID and one of its stats, like `wind.gust`.
export const statRef = (id: string, key: string): string => `${id}.${key}`;

export const statLayer = (ref: string): string =>
  ref.includes(".") ? ref.slice(0, ref.lastIndexOf(".")) : ref;

export const statKey = (ref: string): string => ref.slice(ref.lastIndexOf(".") + 1);

// Undefined for a value that the type doesn't have.
export const statLabel = (type: LayerType, key: string): string | undefined => {
  const kind = KINDS[type] as { stats: readonly string[]; statLabel(key: string): string };
  return kind.stats.includes(key) ? kind.statLabel(key) : undefined;
};
