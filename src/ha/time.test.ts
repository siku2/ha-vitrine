import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { fakeHass } from "~/testing/hass";
import { formatAgo, formatDay, formatDuration } from "./time";

const NOW = Temporal.Instant.from("2026-03-10T12:00:00Z");
const base = fakeHass({ language: "en" });
const hass = {
  ...base,
  locale: { ...base.locale, time_zone: "server" as const },
  config: { ...base.config, time_zone: "UTC" },
};
const ago = (d: Temporal.DurationLike) => NOW.subtract(d);

beforeEach(() => {
  vi.spyOn(Temporal.Now, "instant").mockReturnValue(NOW);
  vi.spyOn(Temporal.Now, "plainDateISO").mockReturnValue(Temporal.PlainDate.from("2026-03-10"));
});
afterEach(() => vi.restoreAllMocks());

test("picks the largest unit that fits", () => {
  expect(formatAgo(hass, ago({ minutes: 59 }))).toBe("59m ago");
  expect(formatAgo(hass, ago({ minutes: 61 }))).toBe("1h ago");
});

test("names the last two days", () => {
  expect(formatDay(hass, ago({ hours: 1 }))).toBe("Today");
  expect(formatDay(hass, ago({ hours: 13 }))).toBe("Yesterday");
  expect(formatDay(hass, ago({ hours: 37 }))).toBe("Sunday, March 8");
});

test("shows at least a second", () => {
  expect(formatDuration(hass, 0)).toBe("1s");
  expect(formatDuration(hass, 80_000)).toBe("1m 20s");
});
