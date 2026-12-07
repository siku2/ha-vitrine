import { SPARK_FILLS, type SparkFill } from "~/components/sparkline";
import { LEVELS, type Step } from "~/design/level";
import { type Mapping, expect, expectOneOf, expectType, isMapping, prune } from "~/ha/validate";

export interface ReadingConfig {
  entity: string;
  name?: string;
  icon?: string;
  thresholds?: Step[];
}

export interface GraphConfig {
  hours_to_show?: number;
  // Drawn as a dashed line at its current value.
  reference?: string;
  fill?: SparkFill;
}

// With `device`, unset entities are picked from the device's sensors.
export interface SpotlightConfig {
  type: string;
  device?: string;
  entity?: string;
  name?: string;
  icon?: string;
  thresholds?: Step[];
  entities?: ReadingConfig[];
  hide_graph?: boolean;
  graph?: GraphConfig;
}

// The config form adds list entries before their required field is set. They are skipped until then.
const complete = (list: unknown, required: string, option: string): unknown[] | undefined => {
  if (list === undefined) return undefined;
  expect(Array.isArray(list), "config.list", { option });
  const done = (list as unknown[]).filter((x) => !isMapping(x) || x[required] !== undefined);
  return done.length > 0 ? done : undefined;
};

// A step without a level or color uses the graph's default color.
const steps = (value: unknown, option: string): Step[] | undefined => {
  const list = complete(value, "value", option);
  for (const [i, s] of (list ?? []).entries()) {
    const o = `${option}[${i}]`;
    expect(isMapping(s), "config.mapping", { option: o });
    const step = s as Mapping;
    expectType(step.value, "number", `${o}.value`);
    expectOneOf(step.level, LEVELS, `${o}.level`);
    expectType(step.color, "string", `${o}.color`);
  }
  return list as Step[] | undefined;
};

export const parseConfig = (config: unknown): SpotlightConfig => {
  expect(isMapping(config), "config.invalid");
  const c = prune(config) as Mapping;
  for (const key of ["device", "entity", "name", "icon"]) expectType(c[key], "string", key);
  expectType(c.hide_graph, "boolean", "hide_graph");
  expect(c.device !== undefined || c.entity !== undefined, "config.required_any", { options: ["entity", "device"] });
  c.thresholds = steps(c.thresholds, "thresholds");
  c.entities = complete(c.entities, "entity", "entities");
  for (const [i, r] of ((c.entities as unknown[] | undefined) ?? []).entries()) {
    expect(isMapping(r), "config.mapping", { option: `entities[${i}]` });
    const reading = r as Mapping;
    for (const key of ["entity", "name", "icon"]) expectType(reading[key], "string", `entities[${i}].${key}`);
    reading.thresholds = steps(reading.thresholds, `entities[${i}].thresholds`);
  }
  if (c.graph !== undefined) {
    expect(isMapping(c.graph), "config.mapping", { option: "graph" });
    const g = c.graph as Mapping;
    expectType(g.reference, "string", "graph.reference");
    expectType(g.hours_to_show, "number", "graph.hours_to_show");
    expect(g.hours_to_show === undefined || (g.hours_to_show as number) > 0, "config.positive", {
      option: "graph.hours_to_show",
    });
    expectOneOf(g.fill, SPARK_FILLS, "graph.fill");
  }
  return prune(c) as unknown as SpotlightConfig;
};
