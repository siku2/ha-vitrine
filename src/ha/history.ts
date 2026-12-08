import type { HomeAssistant } from "./hass";

// Time in ms and value.
export type Sample = readonly [number, number];

interface StatisticValue {
  start: number;
  mean?: number | null;
}

interface HistoryState {
  s: string;
  lu: number;
}

const statistics = async (
  hass: HomeAssistant,
  entity: string,
  start: Temporal.Instant,
  step: Temporal.Duration,
): Promise<Sample[]> => {
  const result = await hass.callWS<Record<string, StatisticValue[]>>({
    type: "recorder/statistics_during_period",
    start_time: start.toString(),
    statistic_ids: [entity],
    period: Temporal.Duration.compare(step, { hours: 1 }) < 0 ? "5minute" : "hour",
    types: ["mean"],
  });
  return (result[entity] ?? []).flatMap((v) =>
    typeof v.mean === "number" && Number.isFinite(v.mean) ? [[v.start, v.mean] as const] : [],
  );
};

// The recorded numeric states of each entity. Other states, like `unavailable`, are left out.
export const fetchHistory = async (
  hass: HomeAssistant,
  entities: readonly string[],
  start: Temporal.Instant,
  end?: Temporal.Instant,
): Promise<Record<string, Sample[]>> => {
  const result = await hass.callWS<Record<string, HistoryState[] | undefined>>({
    type: "history/history_during_period",
    start_time: start.toString(),
    ...(end ? { end_time: end.toString() } : {}),
    entity_ids: entities,
    minimal_response: true,
    no_attributes: true,
  });
  const numeric = (states: HistoryState[] = []): Sample[] =>
    states.flatMap((s) => {
      const v = parseFloat(s.s);
      return Number.isFinite(v) ? [[s.lu * 1000, v] as const] : [];
    });
  return Object.fromEntries(entities.map((id) => [id, numeric(result[id])]));
};

// Long-term statistics where the entity has them, recorded states otherwise.
// `step` is the finest time resolution the caller needs.
export const fetchSamples = async (
  hass: HomeAssistant,
  entity: string,
  start: Temporal.Instant,
  step: Temporal.Duration,
): Promise<Sample[]> => {
  const stats = await statistics(hass, entity, start, step);
  return stats.length > 0 ? stats : ((await fetchHistory(hass, [entity], start))[entity] ?? []);
};

// Averages the samples into `count` buckets of equal duration. Empty buckets are skipped.
export const bucket = (samples: Sample[], from: number, to: number, count: number): Sample[] => {
  const size = (to - from) / count;
  const sums = Array.from({ length: count }, () => 0);
  const counts = Array.from({ length: count }, () => 0);
  for (const [t, v] of samples) {
    const i = Math.min(count - 1, Math.max(0, Math.floor((t - from) / size)));
    sums[i]! += v;
    counts[i]! += 1;
  }
  const out: Sample[] = [];
  for (let i = 0; i < count; i++) {
    if (counts[i]! > 0) out.push([from + (i + 0.5) * size, sums[i]! / counts[i]!]);
  }
  return out;
};
