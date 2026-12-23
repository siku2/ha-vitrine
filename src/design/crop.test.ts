import { expect, test } from "vitest";
import { cropArea, cropRatio } from "./crop";

test("keeps the whole picture without a crop", () => {
  expect(cropArea()).toEqual({ x: 0, y: 0, width: 1, height: 1 });
  expect(cropRatio(16 / 9)).toBe(16 / 9);
});

test("always leaves a part of the picture", () => {
  const { x, width, height } = cropArea({ left: 90, right: 45, top: 90 });
  expect(x).toBeCloseTo(0.6);
  expect(width).toBeCloseTo(0.1);
  expect(height).toBeCloseTo(0.1);
});

test("measures what is left", () => {
  expect(cropArea({ left: 50, top: 25 })).toEqual({ x: 0.5, y: 0.25, width: 0.5, height: 0.75 });
  expect(cropRatio(2, { left: 50 })).toBe(1);
  expect(cropRatio(1, { top: 25, bottom: 25 })).toBe(2);
});
