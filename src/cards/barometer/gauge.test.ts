import { expect, test } from "vitest";
import { niceScale, niceStep } from "./gauge";

test.each([
  [100, 20],
  [2.95, 1],
  [40, 10],
  [12, 2.5],
])("a range of %d gets labels every %d", (range, step) => {
  expect(niceStep(range)).toBe(step);
});

test("niceScale rounds the ends outwards", () => {
  expect(niceScale(28.05, 31.01)).toEqual({ min: 28, max: 31.5, step: 1 });
  expect(niceScale(950, 1050)).toEqual({ min: 950, max: 1050, step: 20 });
});
