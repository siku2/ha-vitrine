import { expect, test } from "vitest";
import { parseConfig } from "./config";

const config = { type: "custom:vitrine-barometer-card", entity: "sensor.pressure" };

test("min must be less than max", () => {
  expect(() => parseConfig({ ...config, min: 1050, max: 950 })).toThrow(
    "min must be less than max",
  );
  expect(parseConfig({ ...config, min: 950 })).toMatchObject({ min: 950 });
});
