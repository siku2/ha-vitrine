import { expect, test } from "vitest";
import { POWER, PRESSURE, SPEED, unitClassOf } from "./units";

test("converts like HA", () => {
  const inHg = PRESSURE.converter("inHg");
  expect(inHg?.to(29.92, "hPa")).toBeCloseTo(1013.2, 1);
  expect(inHg?.from(1013.25, "hPa")).toBeCloseTo(29.92, 2);
  expect(SPEED.converter("km/h")?.to(36, "m/s")).toBeCloseTo(10);
  expect(POWER.converter("kW")?.to(1.5, "W")).toBeCloseTo(1500);
});

test("has no converter for units it doesn't know", () => {
  expect(PRESSURE.converter("torr")).toBeNull();
  expect(PRESSURE.converter(undefined)).toBeNull();
  expect(PRESSURE.converter("km/h")).toBeNull();
  expect(SPEED.converter("Beaufort")).toBeNull();
});

test("finds the class of a unit", () => {
  expect(unitClassOf("mbar")).toBe(PRESSURE);
  expect(unitClassOf("mph")).toBe(SPEED);
  expect(unitClassOf("°C")).toBeNull();
  expect(unitClassOf(undefined)).toBeNull();
});
