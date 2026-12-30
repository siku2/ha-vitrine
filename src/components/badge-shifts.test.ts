import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { BadgeShifts } from "./badge-shifts";
import { NEAR_AFTER } from "./proximity";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const setup = (count: number) => {
  let clock = 0;
  const host = { addController: vi.fn(), removeController: vi.fn(), requestUpdate: vi.fn() };
  const shifts = new BadgeShifts(host as never, () => clock);
  const keys = Array.from({ length: count }, () => ({}));
  return {
    wait: (ms: number) => (clock += ms),
    // The shift of each badge, in the order of `bearings`.
    at: (bearings: readonly number[], marks: readonly number[] = []) => {
      const badges = bearings.map((bearing, i) => ({ key: keys[i]!, bearing }));
      const result = shifts.update(badges, marks);
      return badges.map((b) => result.get(b.key));
    },
  };
};

test("leaves badges on the ring that don't overlap", () => {
  expect(setup(2).at([100, 120])).toEqual([0, 0]);
});

test("stacks badges at the same bearing toward the center, the last one on the ring", () => {
  expect(setup(3).at([100, 105, 100])).toEqual([-2, -1, 0]);
});

test("uses a place again when only the badge in between overlaps both", () => {
  expect(setup(3).at([80, 90, 100])).toEqual([0, -1, 0]);
});

test("moves only the badge on the ring away from a mark", () => {
  expect(setup(2).at([100, 100], [100])).toEqual([-1, 0.5]);
});

test("stacks across north", () => {
  expect(setup(2).at([355, 2])).toEqual([-1, 0]);
});

test("waits before it stacks badges that meet", () => {
  const { at, wait } = setup(2);
  expect(at([100, 200])).toEqual([0, 0]);
  expect(at([195, 200])).toEqual([0, 0]);
  wait(NEAR_AFTER);
  expect(at([195, 200])).toEqual([-1, 0]);
});
