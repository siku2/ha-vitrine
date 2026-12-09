import { expect, test } from "vitest";
import { fakeHass } from "~/testing/hass";
import { fetchWindHistory } from "./history";

const HOUR = 3_600_000;
const now = Temporal.Now.instant().epochMilliseconds;

const hass = fakeHass({
  language: "en",
  entities: [
    {
      id: "sensor.direction",
      state: "180",
      samples: [
        [now - 2 * HOUR, 90],
        [now - HOUR / 2, 180],
      ],
    },
    { id: "sensor.speed", state: "4", samples: [[now - 2 * HOUR, 5]] },
    {
      id: "sensor.gust",
      state: "9",
      samples: [
        [now - 3 * HOUR, 30],
        [now - HOUR / 4, 12],
        [now - HOUR / 8, 9],
      ],
    },
  ],
});

const entities = { direction: "sensor.direction", speed: "sensor.speed", gust: "sensor.gust" };

test("samples the last value before each time", async () => {
  const { samples } = await fetchWindHistory(hass, entities, Temporal.Duration.from({ hours: 1 }));
  expect(samples).toHaveLength(240);
  expect(samples[0]).toEqual({ direction: 90, speed: 5 });
  expect(samples.at(-1)).toEqual({ direction: 180, speed: 5 });
});

test("finds the strongest gust within the period", async () => {
  const { peak } = await fetchWindHistory(hass, entities, Temporal.Duration.from({ hours: 1 }));
  expect(peak?.value).toBe(12);
  expect(peak?.time.epochMilliseconds).toBe(now - HOUR / 4);
});
