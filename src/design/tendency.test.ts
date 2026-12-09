import { expect, test } from "vitest";
import { tendency } from "./tendency";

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
