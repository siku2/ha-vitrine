import { SPARK_FILLS } from "~/components/sparkline";
import { thresholdsSchema } from "~/components/thresholds";
import {
  type Infer,
  cardConfig,
  expect,
  list,
  mapping,
  oneOf,
  optional,
  period,
  number,
  boolean,
  string,
} from "~/schema";

const thresholds = thresholdsSchema();

const reading = mapping({
  entity: string(),
  name: optional(string()),
  icon: optional(string()),
  thresholds: optional(thresholds),
});

export type ReadingConfig = Infer<typeof reading>;

// With `device`, unset entities are picked from the device's sensors.
const parse = cardConfig({
  device: optional(string()),
  entity: optional(string()),
  name: optional(string()),
  icon: optional(string()),
  thresholds: optional(thresholds),
  entities: optional(list(reading, { pending: "entity" })),
  // How much the main sensor changed in this period.
  trend: optional(period()),
  // Shows the main sensor's lowest and highest value in `hours_to_show`.
  min_max: optional(boolean()),
  // The graph's fill, or `none` for no graph. Default: glow.
  graph: optional(oneOf([...SPARK_FILLS, "none"])),
  hours_to_show: optional(number({ min: 1 })),
  // Drawn as a dashed line at its current value.
  reference: optional(string()),
});

export type SpotlightConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): SpotlightConfig => {
  const c = parse(config);
  expect(c.device !== undefined || c.entity !== undefined, "entity", "config.required_any", {
    options: ["entity", "device"],
  });
  return c;
};
