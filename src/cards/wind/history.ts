import type { HomeAssistant } from "~/ha/hass";
import { type Sample, fetchHistory, numericSamples } from "~/ha/history";
import type { WindSample } from "./wind";

export interface WindHistory {
  samples: WindSample[];
  peak?: { value: number; time: Temporal.Instant };
}

const STEPS = 240;

// Value of a step function at each time in `times`. Both must be sorted by time.
const resample = (samples: Sample[], times: number[]) => {
  let i = -1;
  return times.map((t) => {
    while (i + 1 < samples.length && samples[i + 1]![0] <= t) i++;
    return i < 0 ? undefined : samples[i]![1];
  });
};

// The wind at evenly spaced times. Each sample stands for the same share of the period.
export const fetchWindHistory = async (
  hass: HomeAssistant,
  entities: { direction: string; speed: string; gust?: string },
  period: Temporal.Duration,
): Promise<WindHistory> => {
  const end = Temporal.Now.instant();
  const start = end.subtract(period);
  const ids = [entities.direction, entities.speed, ...(entities.gust ? [entities.gust] : [])];
  const history = await fetchHistory(hass, ids, start, end);
  const numeric = (id: string) => numericSamples(history[id] ?? []);

  const from = start.epochMilliseconds;
  const step = period.total("milliseconds") / STEPS;
  const times = Array.from({ length: STEPS }, (_, i) => from + (i + 0.5) * step);
  const direction = resample(numeric(entities.direction), times);
  const speed = resample(numeric(entities.speed), times);
  const samples: WindSample[] = [];
  times.forEach((_, i) => {
    const d = direction[i];
    const s = speed[i];
    if (d !== undefined && s !== undefined) samples.push({ direction: d, speed: s });
  });

  // The first state is the one at `start`, which HA gives with the time of `start`. It may be older.
  let peak: Sample | undefined;
  for (const p of numeric(entities.gust ?? entities.speed)) {
    if (p[0] > from && (!peak || p[1] > peak[1])) peak = p;
  }
  return {
    samples,
    peak: peak && { value: peak[1], time: Temporal.Instant.fromEpochMilliseconds(peak[0]) },
  };
};
