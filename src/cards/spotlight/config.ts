import { SPARK_FILLS, type SparkFill } from "../../components/sparkline";
import { LEVELS, type Step } from "../../design/level";
import { type Mapping, expect, expectType, isMapping, prune } from "../../ha/validate";

export interface ReadingConfig {
  entity: string;
  name?: string;
  icon?: string;
  thresholds?: Step[];
}

export interface GraphConfig {
  // Defaults to the spotlight entity.
  entity?: string;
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
const complete = (list: unknown, required: string, path: string): unknown[] | undefined => {
  if (list === undefined) return undefined;
  expect(Array.isArray(list), `${path} must be a list`);
  const done = (list as unknown[]).filter((x) => !isMapping(x) || x[required] !== undefined);
  return done.length > 0 ? done : undefined;
};

// A step without a level or color uses the graph's default color.
const steps = (value: unknown, path: string): Step[] | undefined => {
  const list = complete(value, "value", path);
  for (const [i, s] of (list ?? []).entries()) {
    const p = `${path}[${i}]`;
    expect(isMapping(s), `${p} must be a mapping`);
    const step = s as Mapping;
    expectType(step.value, "number", `${p}.value`);
    expect(
      step.level === undefined || LEVELS.includes(step.level as never),
      `${p}.level must be one of ${LEVELS.join(", ")}`,
    );
    if (step.color !== undefined) expectType(step.color, "string", `${p}.color`);
  }
  return list as Step[] | undefined;
};

export const parseConfig = (config: unknown): SpotlightConfig => {
  expect(isMapping(config), "Invalid configuration");
  const c = prune(config) as Mapping;
  for (const key of ["device", "entity", "name", "icon"]) {
    if (c[key] !== undefined) expectType(c[key], "string", key);
  }
  if (c.hide_graph !== undefined) expectType(c.hide_graph, "boolean", "hide_graph");
  expect(c.device !== undefined || c.entity !== undefined, "entity or device is required");
  c.thresholds = steps(c.thresholds, "thresholds");
  c.entities = complete(c.entities, "entity", "entities");
  for (const [i, r] of ((c.entities as unknown[] | undefined) ?? []).entries()) {
    expect(isMapping(r), `entities[${i}] must be a mapping with an entity`);
    const reading = r as Mapping;
    for (const key of ["entity", "name", "icon"]) {
      if (reading[key] !== undefined) expectType(reading[key], "string", `entities[${i}].${key}`);
    }
    reading.thresholds = steps(reading.thresholds, `entities[${i}].thresholds`);
  }
  if (c.graph !== undefined) {
    expect(isMapping(c.graph), "graph must be a mapping");
    const g = c.graph as Mapping;
    for (const key of ["entity", "reference"]) {
      if (g[key] !== undefined) expectType(g[key], "string", `graph.${key}`);
    }
    if (g.hours_to_show !== undefined) expectType(g.hours_to_show, "number", "graph.hours_to_show");
    expect(g.hours_to_show === undefined || (g.hours_to_show as number) > 0, "graph.hours_to_show must be positive");
    expect(
      g.fill === undefined || SPARK_FILLS.includes(g.fill as never),
      `graph.fill must be one of ${SPARK_FILLS.join(", ")}`,
    );
  }
  return prune(c) as unknown as SpotlightConfig;
};
