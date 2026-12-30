import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { AWAY_AFTER, NEAR_AFTER, Proximity } from "./proximity";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

let clock = 0;

// Moves the clock and the timers together.
const advance = (ms: number) => {
  clock += ms;
  vi.advanceTimersByTime(ms);
};

const setup = () => {
  const host = { addController: vi.fn(), removeController: vi.fn(), requestUpdate: vi.fn() };
  const proximity = new Proximity(host as never, { near: 16, away: 22 }, () => clock);
  return { host, proximity };
};

test("starts near when a mark is already close", () => {
  expect(setup().proximity.update(100, [105])).toBe(true);
});

test("ignores a mark that passes quickly", () => {
  const { proximity } = setup();
  proximity.update(100, [200]);
  expect(proximity.update(100, [100])).toBe(false);
  advance(NEAR_AFTER - 1000);
  expect(proximity.update(100, [200])).toBe(false);
  advance(2000);
  expect(proximity.update(100, [200])).toBe(false);
});

test("is near once a mark stays close, and asks for an update then", () => {
  const { host, proximity } = setup();
  proximity.update(100, [200]);
  proximity.update(100, [95]);
  advance(NEAR_AFTER);
  expect(host.requestUpdate).toHaveBeenCalledOnce();
  expect(proximity.update(100, [95])).toBe(true);
});

test("keeps waiting while a mark wobbles just past the threshold", () => {
  const { proximity } = setup();
  proximity.update(100, [200]);
  proximity.update(100, [110]);
  advance(NEAR_AFTER / 2);
  proximity.update(100, [118]);
  advance(NEAR_AFTER / 2);
  expect(proximity.update(100, [112])).toBe(true);
});

test("is away only after the marks stay away", () => {
  const { proximity } = setup();
  proximity.update(100, [100]);
  expect(proximity.update(100, [200])).toBe(true);
  advance(AWAY_AFTER - 1000);
  proximity.update(100, [100]);
  advance(2000);
  expect(proximity.update(100, [200])).toBe(true);
  advance(AWAY_AFTER);
  expect(proximity.update(100, [200])).toBe(false);
});

test("measures across north", () => {
  expect(setup().proximity.update(355, [5])).toBe(true);
});
