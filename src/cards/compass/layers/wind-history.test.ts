import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { fakeHass } from "~/testing/hass";
import { loadWindHistory, windPeak, windSpans } from "./wind-history";

const MIN = 60_000;
const now = Temporal.Now.instant().epochMilliseconds;
const hour = Temporal.Duration.from({ hours: 1 });
const entities = { direction: "sensor.direction", speed: "sensor.speed", gust: "sensor.gust" };

const hass = fakeHass({
  language: "en",
  entities: [
    {
      id: entities.direction,
      state: "180",
      samples: [
        [epochMs(now - 120 * MIN), 90],
        [epochMs(now - 30 * MIN), 180],
      ],
    },
    { id: entities.speed, state: "4", samples: [[epochMs(now - 120 * MIN), 5]] },
    {
      id: entities.gust,
      state: "9",
      samples: [
        [epochMs(now - 180 * MIN), 30],
        [epochMs(now - 15 * MIN), 12],
        [epochMs(now - 5 * MIN), 9],
      ],
    },
  ],
});

test("weights the wind by how long it lasted", async () => {
  const spans = windSpans(await loadWindHistory(hass, entities, hour));
  expect(spans.map((s) => s.direction)).toEqual([90, 180]);
  expect(spans[0]!.duration / MIN).toBeCloseTo(30, 0);
  expect(spans[1]!.duration / MIN).toBeCloseTo(30, 0);
});

test("leaves out the time without a number", () => {
  const history = {
    start: Temporal.Instant.fromEpochMilliseconds(0),
    end: Temporal.Instant.fromEpochMilliseconds(30),
    direction: [{ time: epochMs(0), value: 90 }],
    speed: [
      { time: epochMs(0), value: 5 },
      { time: epochMs(10), value: null },
      { time: epochMs(20), value: 6 },
    ],
    peak: [],
  };
  expect(windSpans(history)).toEqual([
    { direction: 90, speed: 5, duration: 10 },
    { direction: 90, speed: 6, duration: 10 },
  ]);
});

test("finds the strongest gust within the period", async () => {
  const peak = windPeak(await loadWindHistory(hass, entities, hour));
  expect(peak?.value).toBe(12);
  expect(peak?.time.epochMilliseconds).toBe(now - 15 * MIN);
});

test("loads only the new states and drops the old ones", async () => {
  const calls: unknown[] = [];
  const counting = {
    ...hass,
    callWS: <T>(msg: { type: string; [key: string]: unknown }) => (
      calls.push(msg.start_time),
      hass.callWS<T>(msg)
    ),
  };
  const first = await loadWindHistory(counting, entities, hour);
  const second = await loadWindHistory(counting, entities, hour, first);
  expect(calls[1]).toBe(first.end.toString());
  expect(second.direction.map((r) => r.value)).toEqual([90, 180]);
  expect(second.direction[0]?.time).toBe(second.start.epochMilliseconds);
});

const day = Temporal.Duration.from({ hours: 24 });
const BUCKET = 5 * MIN;

// Answers with fixed statistics and history, and records the requests.
const fixed = (statistics: unknown, history: unknown) => {
  const messages: { type: string; [key: string]: unknown }[] = [];
  const answering = {
    ...hass,
    callWS: async <T>(msg: { type: string; [key: string]: unknown }) => {
      messages.push(msg);
      return (msg.type === "recorder/statistics_during_period" ? statistics : history) as T;
    },
  };
  return { hass: answering, messages };
};

test("uses 5-minute statistics for long periods", async () => {
  const t0 = Math.floor((now - 60 * MIN) / BUCKET) * BUCKET;
  const row = (i: number, mean: number, max: number) => ({
    start: t0 + i * BUCKET,
    end: t0 + (i + 1) * BUCKET,
    mean,
    max,
  });
  const { hass, messages } = fixed(
    {
      [entities.direction]: [row(0, 90, 100), row(1, 180, 190), row(3, 270, 280)],
      [entities.speed]: [row(0, 5, 8), row(1, 6, 9), row(3, 7, 10)],
      [entities.gust]: [row(0, 10, 15), row(1, 11, 25), row(3, 12, 20)],
    },
    { [entities.direction]: [{ s: "0", lu: (t0 + 4 * BUCKET) / 1000 }] },
  );
  const history = await loadWindHistory(hass, entities, day);
  expect(messages[1]).toMatchObject({
    type: "history/history_during_period",
    start_time: Temporal.Instant.fromEpochMilliseconds(t0 + 4 * BUCKET).toString(),
  });
  expect(history.direction).toEqual([
    { time: t0, value: 90 },
    { time: t0 + BUCKET, value: 180 },
    { time: t0 + 2 * BUCKET, value: null },
    { time: t0 + 3 * BUCKET, value: 270 },
    { time: t0 + 4 * BUCKET, value: 0 },
  ]);
  expect(windPeak(history)?.value).toBe(25);
});

test("uses hourly statistics for periods of several days", async () => {
  const { hass, messages } = fixed({}, {});
  await loadWindHistory(hass, entities, Temporal.Duration.from({ hours: 7 * 24 }));
  expect(messages[0]).toMatchObject({ period: "hour" });
});

test("takes the peak speed from the highest values without a gust sensor", async () => {
  const t0 = Math.floor((now - 60 * MIN) / BUCKET) * BUCKET;
  const row = { start: t0, end: t0 + BUCKET, mean: 5, max: 9 };
  const { hass } = fixed({ [entities.direction]: [row], [entities.speed]: [row] }, {});
  const history = await loadWindHistory(hass, { ...entities, gust: undefined }, day);
  expect(history.speed[0]?.value).toBe(5);
  expect(windPeak(history)?.value).toBe(9);
});

test("loads the history when an entity has no statistics", async () => {
  const { hass, messages } = fixed({}, {});
  await loadWindHistory(hass, entities, day);
  expect(messages.map((m) => m.type)).toEqual([
    "recorder/statistics_during_period",
    "history/history_during_period",
  ]);
  expect(messages[1]?.start_time).toBe(messages[0]?.start_time);
});
