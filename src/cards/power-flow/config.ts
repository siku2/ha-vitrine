import type { EnergyColors } from "../../design/energy";
import type { LineStyle } from "./layout";

export interface ProducerConfig {
  entity: string;
  name?: string;
  icon?: string;
  color?: string;
}

export const LABEL_KEYS = [
  "grid",
  "battery",
  "house",
  "other",
  "autarky",
  "production",
  "consumption",
  "unavailable",
] as const;

export type LabelKey = (typeof LABEL_KEYS)[number];

// Unset sensors come from the energy dashboard.
export interface PowerFlowConfig {
  type: string;
  producers?: ProducerConfig[];
  grid?: string;
  battery?: string;
  battery_soc?: string;
  house?: string;
  autarky?: string;
  max_consumers?: number;
  threshold?: number;
  colors?: EnergyColors;
  lines?: LineStyle;
  labels?: Partial<Record<LabelKey, string>>;
}

type Shape = Record<string, unknown>;

const isObject = (value: unknown): value is Shape => typeof value === "object" && value !== null && !Array.isArray(value);

const expect = (ok: boolean, message: string): void => {
  if (!ok) throw new Error(message);
};

const optional = (value: unknown, type: "string" | "number", key: string): void =>
  expect(value === undefined || typeof value === type, `${key} must be a ${type}`);

const stringMap = (value: unknown, keys: readonly string[], key: string): void => {
  if (value === undefined) return;
  expect(isObject(value), `${key} must be a mapping`);
  for (const [k, v] of Object.entries(value as Shape)) {
    expect(keys.includes(k), `${key}.${k} is not a known option`);
    expect(typeof v === "string", `${key}.${k} must be a string`);
  }
};

// Throws on invalid config. HA then shows the error instead of the card.
export const parseConfig = (config: unknown): PowerFlowConfig => {
  expect(isObject(config), "Invalid configuration");
  const c = config as Shape;
  for (const key of ["grid", "battery", "battery_soc", "house", "autarky"]) optional(c[key], "string", key);
  for (const key of ["max_consumers", "threshold"]) optional(c[key], "number", key);
  expect(c.lines === undefined || c.lines === "curved" || c.lines === "busbar", "lines must be curved or busbar");
  if (c.producers !== undefined) {
    expect(Array.isArray(c.producers), "producers must be a list");
    for (const [i, p] of (c.producers as unknown[]).entries()) {
      expect(isObject(p) && typeof p.entity === "string", `producers[${i}].entity is required`);
      for (const key of ["name", "icon", "color"]) optional((p as Shape)[key], "string", `producers[${i}].${key}`);
    }
  }
  stringMap(c.colors, ["solar", "grid", "battery", "consumer"], "colors");
  stringMap(c.labels, LABEL_KEYS, "labels");
  return c as unknown as PowerFlowConfig;
};
