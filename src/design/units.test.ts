import { expect, test } from "vitest";
import { POWER, PRESSURE, SPEED, unitClassOf } from "./units";

test("converts like HA", () => {
  const inHg = PRESSURE.converter("inHg");
  expect(inHg.to(29.92, "hPa")).toBeCloseTo(1013.2, 1);
  expect(inHg.from(1013.25, "hPa")).toBeCloseTo(29.92, 2);
  expect(SPEED.converter("km/h").to(36, "m/s")).toBeCloseTo(10);
  expect(POWER.converter("kW").to(1.5, "W")).toBeCloseTo(1500);
});

test("knows only its own units", () => {
  expect(PRESSURE.has("mbar")).toBe(true);
  expect(PRESSURE.has("torr")).toBe(false);
  expect(PRESSURE.has(undefined)).toBe(false);
  expect(PRESSURE.has("km/h")).toBe(false);
  expect(SPEED.has("Beaufort")).toBe(false);
});

test("finds the class of a unit", () => {
  expect(unitClassOf("mbar")).toBe(PRESSURE);
  expect(unitClassOf("mph")).toBe(SPEED);
  expect(unitClassOf("°C")).toBeNull();
  expect(unitClassOf(undefined)).toBeNull();
});
