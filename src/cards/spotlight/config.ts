import { LEVELS, type Step } from "../../design/level";
import { type Shape, expect, isObject, optional } from "../../ha/validate";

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
}

// With `device`, unset entities are picked from the device's sensors.
export interface SpotlightConfig {
  type: string;
  device?: string;
  entity?: string;
  name?: string;
  icon?: string;
  thresholds?: Step[];
  entities?: (string | ReadingConfig)[];
  show_graph?: boolean;
  graph?: GraphConfig;
}

const steps = (value: unknown, key: string): void => {
  if (value === undefined) return;
  expect(Array.isArray(value), `${key} must be a list`);
  for (const [i, s] of (value as unknown[]).entries()) {
    const k = `${key}[${i}]`;
    expect(isObject(s) && typeof s.value === "number", `${k}.value must be a number`);
    const step = s as Shape;
    expect(
      step.level === undefined || LEVELS.includes(step.level as never),
      `${k}.level must be one of ${LEVELS.join(", ")}`,
    );
    optional(step.color, "string", `${k}.color`);
    expect(step.level !== undefined || step.color !== undefined, `${k} needs a level or a color`);
  }
};

export const parseConfig = (config: unknown): SpotlightConfig => {
  expect(isObject(config), "Invalid configuration");
  const c = config as Shape;
  for (const key of ["device", "entity", "name", "icon"]) optional(c[key], "string", key);
  optional(c.show_graph, "boolean", "show_graph");
  expect(c.device !== undefined || c.entity !== undefined, "entity or device is required");
  steps(c.thresholds, "thresholds");
  if (c.entities !== undefined) {
    expect(Array.isArray(c.entities), "entities must be a list");
    for (const [i, r] of (c.entities as unknown[]).entries()) {
      if (typeof r === "string") continue;
      expect(isObject(r) && typeof r.entity === "string", `entities[${i}].entity is required`);
      for (const key of ["name", "icon"]) optional((r as Shape)[key], "string", `entities[${i}].${key}`);
      steps((r as Shape).thresholds, `entities[${i}].thresholds`);
    }
  }
  if (c.graph !== undefined) {
    expect(isObject(c.graph), "graph must be a mapping");
    const g = c.graph as Shape;
    for (const key of ["entity", "reference"]) optional(g[key], "string", `graph.${key}`);
    optional(g.hours_to_show, "number", "graph.hours_to_show");
    expect(g.hours_to_show === undefined || (g.hours_to_show as number) > 0, "graph.hours_to_show must be positive");
  }
  return c as unknown as SpotlightConfig;
};
