import { describe, expect, test } from "vitest";
import { beaufort, buildRose, defaultBands, sector, toMetersPerSecond } from "./wind";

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

  test("converts the sensor's unit", () => {
    expect(toMetersPerSecond(36, "km/h")).toBeCloseTo(10);
    expect(toMetersPerSecond(10, undefined)).toBe(10);
  });
});

describe("sector", () => {
  test.each([
    [0, 0],
    [11, 0],
    [12, 1],
    [354, 0],
    [-90, 12],
    [720, 0],
  ])("%d degrees is sector %d", (deg, i) => {
    expect(sector(deg)).toBe(i);
  });
});

test("default bands are Beaufort 0, 2 and 4 in the sensor's unit", () => {
  expect(defaultBands("m/s")).toEqual([1, 3, 8]);
  expect(defaultBands("km/h")).toEqual([2, 12, 28]);
});

describe("buildRose", () => {
  const rose = buildRose(
    [
      { direction: 0, speed: 0.2 },
      { direction: 0, speed: 2 },
      { direction: 0, speed: 9 },
      { direction: 90, speed: 5 },
    ],
    [1, 3, 8],
  );

  test("counts slow samples as calm, without a direction", () => {
    expect(rose.calm).toBe(0.25);
  });

  test("puts each sample in its sector and speed band", () => {
    expect(rose.shares[0]).toEqual([0.25, 0, 0.25]);
    expect(rose.shares[4]).toEqual([0, 0.25, 0]);
    expect(rose.max).toBe(0.5);
  });

  test("is empty without samples", () => {
    expect(buildRose([], [1]).calm).toBe(0);
  });
});
