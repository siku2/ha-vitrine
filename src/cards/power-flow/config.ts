import type { EnergyColors } from "~/design/energy";
import { type Mapping, expect, expectOneOf, expectType, isMapping, prune } from "~/ha/validate";
import { LINE_STYLES, type LineStyle } from "./layout";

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

const stringMap = (value: unknown, keys: readonly string[], option: string): void => {
  if (value === undefined) return;
  expect(isMapping(value), "config.mapping", { option });
  for (const [k, v] of Object.entries(value as Mapping)) {
    expect(keys.includes(k), "config.unknown", { option: `${option}.${k}` });
    expectType(v, "string", `${option}.${k}`);
  }
};

export const parseConfig = (config: unknown): PowerFlowConfig => {
  expect(isMapping(config), "config.invalid");
  const c = prune(config) as Mapping;
  for (const key of ["grid", "battery", "battery_soc", "house", "autarky"]) expectType(c[key], "string", key);
  for (const key of ["max_consumers", "threshold"]) expectType(c[key], "number", key);
  expectOneOf(c.lines, LINE_STYLES, "lines");
  if (c.producers !== undefined) {
    expect(Array.isArray(c.producers), "config.list", { option: "producers" });
    // The config form adds a producer before its sensor is picked.
    c.producers = (c.producers as unknown[]).filter((p) => !isMapping(p) || p.entity !== undefined);
    if ((c.producers as unknown[]).length === 0) delete c.producers;
  }
  if (c.producers !== undefined) {
    for (const [i, p] of (c.producers as unknown[]).entries()) {
      expect(isMapping(p) && typeof p.entity === "string", "config.required", { option: `producers[${i}].entity` });
      for (const key of ["name", "icon", "color"]) expectType((p as Mapping)[key], "string", `producers[${i}].${key}`);
    }
  }
  stringMap(c.colors, ["solar", "grid", "battery", "consumer"], "colors");
  stringMap(c.labels, LABEL_KEYS, "labels");
  return c as unknown as PowerFlowConfig;
};
