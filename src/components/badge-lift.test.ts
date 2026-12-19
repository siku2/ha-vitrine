import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { BadgeLift, LIFT_AFTER, RETURN_AFTER } from "./badge-lift";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

let clock = 0;

// Moves the lift's clock and the timers together.
const advance = (ms: number) => {
  clock += ms;
  vi.advanceTimersByTime(ms);
};

const setup = () => {
  const host = { addController: vi.fn(), removeController: vi.fn(), requestUpdate: vi.fn() };
  const lift = new BadgeLift(host as never, () => clock);
  return { host, lift };
};

test("starts lifted when a mark is already close", () => {
  expect(setup().lift.update(100, [105])).toBe(true);
});

test("ignores a mark that passes quickly", () => {
  const { lift } = setup();
  lift.update(100, [200]);
  expect(lift.update(100, [100])).toBe(false);
  advance(LIFT_AFTER - 1000);
  expect(lift.update(100, [200])).toBe(false);
  advance(2000);
  expect(lift.update(100, [200])).toBe(false);
});

test("lifts once a mark stays close, and asks for an update then", () => {
  const { host, lift } = setup();
  lift.update(100, [200]);
  lift.update(100, [95]);
  advance(LIFT_AFTER);
  expect(host.requestUpdate).toHaveBeenCalledOnce();
  expect(lift.update(100, [95])).toBe(true);
});

test("keeps waiting while a mark wobbles just past the threshold", () => {
  const { lift } = setup();
  lift.update(100, [200]);
  lift.update(100, [110]);
  advance(LIFT_AFTER / 2);
  lift.update(100, [118]);
  advance(LIFT_AFTER / 2);
  expect(lift.update(100, [112])).toBe(true);
});

test("returns only after the marks stay away", () => {
  const { lift } = setup();
  lift.update(100, [100]);
  expect(lift.update(100, [200])).toBe(true);
  advance(RETURN_AFTER - 1000);
  lift.update(100, [100]);
  advance(2000);
  expect(lift.update(100, [200])).toBe(true);
  advance(RETURN_AFTER);
  expect(lift.update(100, [200])).toBe(false);
});

test("measures across north", () => {
  expect(setup().lift.update(355, [5])).toBe(true);
});
