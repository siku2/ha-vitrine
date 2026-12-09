import { expect, test } from "vitest";
import { TENDENCY_LIMITS, changeDecimals } from "./pressure";
import { tendency } from "./tendency";
import { converter } from "./units";

test.each([
  [0, "steady"],
  [0.05, "steady"],
  [-0.1, "falling_slowly"],
  [1.5, "rising_slowly"],
  [1.6, "rising"],
  [-3.6, "falling_quickly"],
  [6.1, "rising_very_quickly"],
  [-12, "falling_very_quickly"],
])("a change of %d hPa in 3 hours is %s", (change, expected) => {
  expect(tendency(change, TENDENCY_LIMITS)).toBe(expected);
});

test.each([
  ["hPa", 1],
  ["Pa", 0],
  ["kPa", 2],
  ["inHg", 3],
  ["mmHg", 2],
])("shows changes in %s with %d decimals", (unit, decimals) => {
  const pressure = converter("pressure", unit);
  expect(pressure && changeDecimals(pressure)).toBe(decimals);
});
