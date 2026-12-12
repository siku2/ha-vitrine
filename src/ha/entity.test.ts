import { expect, test } from "vitest";
import { POWER } from "~/design/units";
import { fakeHass } from "~/testing/hass";
import { readQuantity } from "./entity";

const hass = fakeHass({
  language: "en",
  entities: [
    { id: "sensor.kw", state: "1.5", unit: "kW" },
    { id: "sensor.odd", state: "3", unit: "horsepower" },
    { id: "sensor.bare", state: "3" },
    { id: "sensor.off", state: "unavailable", unit: "W" },
  ],
});

test("converts the state into the unit", () => {
  expect(readQuantity(hass, "sensor.kw", POWER, "W")).toBe(1500);
});

test("doesn't guess an unknown or missing unit", () => {
  expect(readQuantity(hass, "sensor.odd", POWER, "W")).toBeNull();
  expect(readQuantity(hass, "sensor.bare", POWER, "W")).toBeNull();
});

test("has no value without a number", () => {
  expect(readQuantity(hass, "sensor.off", POWER, "W")).toBeNull();
  expect(readQuantity(hass, undefined, POWER, "W")).toBeNull();
});
