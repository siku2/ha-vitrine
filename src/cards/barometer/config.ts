import { LEVELS } from "~/design/level";
import { cardConfig, expect, list, mapping, number, oneOf, optional, string } from "~/ha/schema";

// A step without a level or color keeps the default color.
const thresholds = list(
  mapping({ value: number(), level: optional(oneOf(LEVELS)), color: optional(string()) }),
  { pending: "value" },
);

// `min` and `max` are the ends of the gauge, in the sensor's unit.
const parse = cardConfig({
  entity: string(),
  name: optional(string()),
  min: optional(number()),
  max: optional(number()),
  thresholds: optional(thresholds),
});

export type BarometerConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): BarometerConfig => {
  const c = parse(config);
  expect(c.min === undefined || c.max === undefined || c.min < c.max, "config.min_max");
  return c;
};
