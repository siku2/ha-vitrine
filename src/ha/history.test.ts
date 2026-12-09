import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { fakeHass } from "~/testing/hass";
import { fetchHistory, numericSamples } from "./history";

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
