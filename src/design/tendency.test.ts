import { expect, test } from "vitest";
import { tendency, tendencyScale } from "./tendency";
import { PRESSURE } from "./units";

const LIMITS = [1, 2, 3, 4] as const;

test.each([
  [0, "steady"],
  [0.5, "steady"],
  [-1, "falling_slowly"],
  [2, "rising"],
  [-3, "falling_quickly"],
  [4, "rising_very_quickly"],
  [-10, "falling_very_quickly"],
])("a change of %d is %s", (change, expected) => {
  expect(tendency(change, LIMITS)).toBe(expected);
});

const scale = tendencyScale({ units: PRESSURE, unit: "hPa", period: "3h", limits: [0.1, 1, 2, 3] });

test.each([
  ["hPa", 1],
  ["Pa", 0],
  ["kPa", 2],
  ["inHg", 3],
  ["mmHg", 2],
])("shows changes in %s with the decimals of the smallest limit", (unit, decimals) => {
  expect(scale.reader(unit)?.decimals).toBe(decimals);
});

test("converts changes into the unit of the limits", () => {
  expect(scale.reader("Pa")?.of(-150)).toBe("falling");
});

test("has no reader for units that the class doesn't know", () => {
  expect(scale.reader("torr")).toBeNull();
  expect(scale.reader(undefined)).toBeNull();
});
