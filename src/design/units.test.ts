import { expect, test } from "vitest";
import { converter, unitClassOf } from "./units";

test("converts like HA", () => {
  const inHg = converter("pressure", "inHg");
  expect(inHg?.to(29.92, "hPa")).toBeCloseTo(1013.2, 1);
  expect(inHg?.from(1013.25, "hPa")).toBeCloseTo(29.92, 2);
  expect(converter("speed", "km/h")?.to(36, "m/s")).toBeCloseTo(10);
  expect(converter("power", "kW")?.to(1.5, "W")).toBeCloseTo(1500);
});

test("has no converter for units it doesn't know", () => {
  expect(converter("pressure", "torr")).toBeNull();
  expect(converter("pressure", undefined)).toBeNull();
  expect(converter("pressure", "km/h")).toBeNull();
  expect(converter("speed", "Beaufort")).toBeNull();
});

test("finds the class of a unit", () => {
  expect(unitClassOf("mbar")).toBe("pressure");
  expect(unitClassOf("mph")).toBe("speed");
  expect(unitClassOf("°C")).toBeNull();
  expect(unitClassOf(undefined)).toBeNull();
});
