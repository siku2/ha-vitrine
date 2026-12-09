import { expect, test } from "vitest";
import { formatPeriod, isPeriod, periodDuration, sortPeriods } from "./period";

test("accepts hours and days", () => {
  expect(["1h", "36h", "7d"].every(isPeriod)).toBe(true);
  expect(["0h", "1w", "1.5h", "h", 3].some(isPeriod)).toBe(false);
});

test("days are 24 hours", () => {
  expect(periodDuration("7d").total("hours")).toBe(168);
});

test("sorts by length", () => {
  expect(sortPeriods(new Set(["7d", "1h", "36h"] as const))).toEqual(["1h", "36h", "7d"]);
});

test("formats in the language", () => {
  expect(formatPeriod("24h", "en")).toBe("24h");
  expect(formatPeriod("7d", "en")).toBe("7d");
});
