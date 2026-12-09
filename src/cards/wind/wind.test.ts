import { describe, expect, test } from "vitest";
import { bandMinimums, buildRose, prevailing } from "./wind";

test("bands start at the minimum of their force, in the sensor's unit", () => {
  const [calm, ...rest] = bandMinimums([5, 1, 3], "km/h");
  expect(calm).toBeCloseTo(1.8);
  expect(rest.map(Math.round)).toEqual([12, 28]);
});

describe("buildRose", () => {
  const rose = buildRose(
    [
      { direction: 0, speed: 0.2, duration: 10 },
      { direction: 0, speed: 2, duration: 10 },
      { direction: 0, speed: 9, duration: 10 },
      { direction: 90, speed: 5, duration: 10 },
    ],
    [1, 3, 8],
  )!;

  test("counts the time below the first band as calm", () => {
    expect(rose.calm).toBe(0.25);
  });

  test("weights each span by its duration", () => {
    expect(rose.shares[0]).toEqual([0.25, 0, 0.25]);
    expect(rose.shares[4]).toEqual([0, 0.25, 0]);
    expect(rose.max).toBe(0.5);
    expect(prevailing(rose)).toBe(0);
  });

  test("is null without any time", () => {
    expect(buildRose([], [1])).toBeNull();
  });
});
