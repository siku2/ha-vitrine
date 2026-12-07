import type { EnergyColors } from "../../design/energy";
import { type Mapping, expect, expectType, isMapping, prune } from "../../ha/validate";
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

const stringMap = (value: unknown, keys: readonly string[], key: string): void => {
  if (value === undefined) return;
  expect(isMapping(value), `${key} must be a mapping`);
  for (const [k, v] of Object.entries(value as Mapping)) {
    expect(keys.includes(k), `${key}.${k} is not a known option`);
    expect(typeof v === "string", `${key}.${k} must be a string`);
  }
};

export const parseConfig = (config: unknown): PowerFlowConfig => {
  expect(isMapping(config), "Invalid configuration");
  const c = prune(config) as Mapping;
  for (const key of ["grid", "battery", "battery_soc", "house", "autarky"]) {
    if (c[key] !== undefined) expectType(c[key], "string", key);
  }
  for (const key of ["max_consumers", "threshold"]) {
    if (c[key] !== undefined) expectType(c[key], "number", key);
  }
  expect(c.lines === undefined || c.lines === "curved" || c.lines === "busbar", "lines must be curved or busbar");
  if (c.producers !== undefined) {
    expect(Array.isArray(c.producers), "producers must be a list");
    // The config form adds a producer before its sensor is picked.
    c.producers = (c.producers as unknown[]).filter((p) => !isMapping(p) || p.entity !== undefined);
    if ((c.producers as unknown[]).length === 0) delete c.producers;
  }
  if (c.producers !== undefined) {
    for (const [i, p] of (c.producers as unknown[]).entries()) {
      expect(isMapping(p) && typeof p.entity === "string", `producers[${i}].entity is required`);
      const producer = p as Mapping;
      for (const key of ["name", "icon", "color"]) {
        if (producer[key] !== undefined) expectType(producer[key], "string", `producers[${i}].${key}`);
      }
    }
  }
  stringMap(c.colors, ["solar", "grid", "battery", "consumer"], "colors");
  stringMap(c.labels, LABEL_KEYS, "labels");
  return c as unknown as PowerFlowConfig;
};
