import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { fakeHass } from "~/testing/hass";
import { fetchHistory, fetchSamples, numericSamples, valueAt } from "./history";

test("numericSamples keeps the states that are numbers", () => {
  expect(
    numericSamples([
      { state: "1.5", time: epochMs(1000) },
      { state: "unavailable", time: epochMs(2000) },
      { state: "unknown", time: epochMs(3000) },
      { state: "-2", time: epochMs(4000) },
    ]),
  ).toEqual([
    [epochMs(1000), 1.5],
    [epochMs(4000), -2],
  ]);
});

test("fetchHistory gives whole milliseconds", async () => {
  const hass = fakeHass({
    language: "en",
    entities: [{ id: "sensor.a", state: "1", samples: [[epochMs(1_000_000), 1]] }],
  });
  const states = await fetchHistory(hass, ["sensor.a"], Temporal.Instant.fromEpochMilliseconds(0));
  expect(states["sensor.a"]).toEqual([{ state: "1", time: 1_000_000 }]);
});

const samples = [
  [epochMs(1000), 10],
  [epochMs(2000), 20],
] as const;

test("valueAt holds the earlier value by default", () => {
  expect(valueAt(samples, epochMs(1500))).toBe(10);
  expect(valueAt(samples, epochMs(2000))).toBe(20);
});

test("valueAt can interpolate linearly", () => {
  expect(valueAt(samples, epochMs(1500), { interpolation: "linear" })).toBe(15);
});

test("valueAt keeps the last value after the last sample", () => {
  expect(valueAt(samples, epochMs(5000))).toBe(20);
  expect(valueAt(samples, epochMs(5000), { interpolation: "linear" })).toBe(20);
});

test("valueAt has no value before the first sample", () => {
  expect(valueAt(samples, epochMs(500))).toBeNull();
});

test("fetchSamples asks HA for statistics in the sensor's unit", async () => {
  const hass = fakeHass({
    language: "en",
    entities: [{ id: "sensor.p", state: "29.9", unit: "inHg", samples: [[epochMs(0), 29.9]] }],
  });
  const messages: Record<string, unknown>[] = [];
  const spy = {
    ...hass,
    callWS: <T>(m: { type: string }) => (messages.push(m), hass.callWS<T>(m)),
  };
  await fetchSamples(
    spy,
    "sensor.p",
    Temporal.Instant.fromEpochMilliseconds(0),
    Temporal.Duration.from({ hours: 1 }),
  );
  expect(messages[0]).toMatchObject({ units: { pressure: "inHg" } });
});
