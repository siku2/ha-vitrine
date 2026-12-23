import { thresholdsSchema } from "~/components/thresholds";
import { cardConfig, expect, number, optional, string } from "~/schema";

// `min` and `max` are the ends of the gauge, in the sensor's unit.
const parse = cardConfig({
  entity: string(),
  name: optional(string()),
  min: optional(number()),
  max: optional(number()),
  thresholds: optional(thresholdsSchema()),
});

export type BarometerConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): BarometerConfig => {
  const c = parse(config);
  expect(c.min === undefined || c.max === undefined || c.min < c.max, "max", "config.min_max");
  return c;
};
