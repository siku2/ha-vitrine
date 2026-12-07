import type { HomeAssistant } from "./hass";

// Time in ms and value.
export type Sample = readonly [number, number];

interface StatisticValue {
  start: number | string;
  mean?: number | null;
}

interface HistoryState {
  s: string;
  lu: number;
}

const toMs = (t: number | string): number => (typeof t === "number" ? t : Date.parse(t));

const statistics = async (hass: HomeAssistant, entity: string, start: Date): Promise<Sample[]> => {
  const hours = (Date.now() - start.getTime()) / 3_600_000;
  const result = await hass.callWS<Record<string, StatisticValue[]>>({
    type: "recorder/statistics_during_period",
    start_time: start.toISOString(),
    statistic_ids: [entity],
    // 5-minute statistics are only kept as long as the recorder keeps states.
    period: hours <= 72 ? "5minute" : "hour",
    types: ["mean"],
  });
  return (result[entity] ?? []).flatMap((v) =>
    typeof v.mean === "number" && Number.isFinite(v.mean) ? [[toMs(v.start), v.mean] as const] : [],
  );
};

const history = async (hass: HomeAssistant, entity: string, start: Date): Promise<Sample[]> => {
  const result = await hass.callWS<Record<string, HistoryState[]>>({
    type: "history/history_during_period",
    start_time: start.toISOString(),
    entity_ids: [entity],
    minimal_response: true,
    no_attributes: true,
  });
  return (result[entity] ?? []).flatMap((s) => {
    const v = parseFloat(s.s);
    return Number.isFinite(v) ? [[s.lu * 1000, v] as const] : [];
  });
};

// Long-term statistics where the entity has them, recorded states otherwise.
export const fetchSamples = async (hass: HomeAssistant, entity: string, hours: number): Promise<Sample[]> => {
  const start = new Date(Date.now() - hours * 3_600_000);
  const stats = await statistics(hass, entity, start);
  return stats.length > 0 ? stats : history(hass, entity, start);
};

// Averages the samples into `count` buckets of equal duration. Empty buckets are skipped.
export const bucket = (samples: Sample[], from: number, to: number, count: number): Sample[] => {
  const size = (to - from) / count;
  const sums = new Array<number>(count).fill(0);
  const counts = new Array<number>(count).fill(0);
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
