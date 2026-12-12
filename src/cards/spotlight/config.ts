import { SPARK_FILLS } from "~/components/sparkline";
import { LEVELS } from "~/design/level";
import {
  type Infer,
  boolean,
  cardConfig,
  color,
  expect,
  list,
  mapping,
  number,
  oneOf,
  optional,
  period,
  positive,
  string,
} from "~/schema";

// A step without a level or color uses the graph's default color.
const thresholds = list(
  mapping({ value: number(), level: optional(oneOf(LEVELS)), color: optional(color()) }),
  {
    pending: "value",
  },
);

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
  hide_graph: optional(boolean()),
  graph: optional(
    mapping({
      hours_to_show: optional(positive()),
      // Drawn as a dashed line at its current value.
      reference: optional(string()),
      fill: optional(oneOf(SPARK_FILLS)),
    }),
  ),
});

export type SpotlightConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): SpotlightConfig => {
  const c = parse(config);
  expect(c.device !== undefined || c.entity !== undefined, "config.required_any", {
    options: ["entity", "device"],
  });
  return c;
};
