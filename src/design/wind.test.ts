import { describe, expect, test } from "vitest";
import {
  beaufort,
  beaufortMinimum,
  compassPoint,
  fromMetersPerSecond,
  toMetersPerSecond,
} from "./wind";

describe("beaufort", () => {
  test.each([
    [0, 0],
    [0.5, 1],
    [5.4, 3],
    [20.8, 9],
    [40, 12],
  ])("%d m/s is force %d", (speed, force) => {
    expect(beaufort(speed)).toBe(force);
  });

  test("a force starts at its minimum", () => {
    expect(beaufortMinimum(0)).toBe(0);
    expect(beaufort(beaufortMinimum(5))).toBe(5);
  });
});

test("converts speeds", () => {
  expect(toMetersPerSecond(36, "km/h")).toBeCloseTo(10);
  expect(fromMetersPerSecond(10, "km/h")).toBeCloseTo(36);
  expect(toMetersPerSecond(10, undefined)).toBe(10);
});

test.each([
  [0, "n"],
  [11, "n"],
  [12, "nne"],
  [354, "n"],
  [-90, "w"],
  [720, "n"],
] as const)("%d degrees is %s", (bearing, point) => {
  expect(compassPoint(bearing)).toBe(point);
});
