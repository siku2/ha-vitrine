import { expect, test } from "vitest";
import { type Rect, arrange } from "./arrange";

const overlap = (a: Rect, b: Rect): boolean =>
  a.x < b.x + b.width - 0.01 &&
  b.x < a.x + a.width - 0.01 &&
  a.y < b.y + b.height - 0.01 &&
  b.y < a.y + a.height - 0.01;

const sizes = [
  { width: 1000, height: 600 },
  { width: 390, height: 300 },
  { width: 1600, height: 500 },
];

test("keeps all tiles inside and apart", () => {
  for (const size of sizes)
    for (let count = 1; count <= 6; count++)
      for (let large = 0; large <= count; large++) {
        const tiles = arrange(
          Array.from({ length: count }, (_, i) => i < large),
          size,
          8,
        );
        expect(tiles).toHaveLength(count);
        for (const [i, r] of tiles.entries()) {
          expect(r.width).toBeGreaterThan(15);
          expect(r.x).toBeGreaterThanOrEqual(-0.01);
          expect(r.y).toBeGreaterThanOrEqual(-0.01);
          expect(r.x + r.width).toBeLessThanOrEqual(size.width + 0.01);
          expect(r.y + r.height).toBeLessThanOrEqual(size.height + 0.01);
          for (const other of tiles.slice(i + 1)) expect(overlap(r, other)).toBe(false);
        }
      }
});

test("lines the small tiles up with the large one", () => {
  const [a, b, c, d] = arrange([false, true, false, false], { width: 1000, height: 600 }, 8);
  expect(a!.x).toBeCloseTo(b!.x);
  expect(d!.x + d!.width).toBeCloseTo(b!.x + b!.width);
  expect(a!.y).toBeCloseTo(b!.y + b!.height + 8);
  expect(c!.width).toBeCloseTo(a!.width);
  expect(b!.width).toBeGreaterThan(3 * a!.width);
});

test("places every tile in a box that is too small for them", () => {
  for (const size of [
    { width: 0, height: 0 },
    { width: 300, height: 0 },
    { width: 20, height: 20 },
  ])
    expect(arrange([true, false, false, false], size, 8)).toHaveLength(4);
});
