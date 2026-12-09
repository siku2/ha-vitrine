import { expect, test } from "vitest";
import { PRESSURE_TENDENCY } from "./pressure";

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
  expect(PRESSURE_TENDENCY.reader("hPa")?.of(change)).toBe(expected);
});

test("shows changes of 0.1 hPa", () => {
  expect(PRESSURE_TENDENCY.reader("hPa")?.decimals).toBe(1);
  expect(PRESSURE_TENDENCY.reader("inHg")?.decimals).toBe(3);
});
