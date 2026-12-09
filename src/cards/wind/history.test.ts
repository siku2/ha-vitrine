import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { fakeHass } from "~/testing/hass";
import { loadWindHistory, windPeak, windSpans } from "./history";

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
  const history = await loadWindHistory(hass, entities, hour);
  const spans = windSpans(history, entities);
  expect(spans.map((s) => s.direction)).toEqual([90, 180]);
  expect(spans[0]!.duration / MIN).toBeCloseTo(30, 0);
  expect(spans[1]!.duration / MIN).toBeCloseTo(30, 0);
});

test("leaves out the time without a number", () => {
  const start = Temporal.Instant.fromEpochMilliseconds(0);
  const history = {
    start,
    end: Temporal.Instant.fromEpochMilliseconds(30),
    states: {
      [entities.direction]: [{ state: "90", time: epochMs(0) }],
      [entities.speed]: [
        { state: "5", time: epochMs(0) },
        { state: "unavailable", time: epochMs(10) },
        { state: "6", time: epochMs(20) },
      ],
    },
  };
  expect(windSpans(history, entities)).toEqual([
    { direction: 90, speed: 5, duration: 10 },
    { direction: 90, speed: 6, duration: 10 },
  ]);
});

test("finds the strongest gust within the period", async () => {
  const peak = windPeak(await loadWindHistory(hass, entities, hour), entities);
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
  expect(second.states[entities.direction]?.map((s) => s.state)).toEqual(["90", "180"]);
  expect(second.states[entities.direction]?.[0]?.time).toBe(second.start.epochMilliseconds);
});
