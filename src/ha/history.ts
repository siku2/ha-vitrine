import { callWS } from "./ws";
import { type EpochMs, epochMs } from "~/design/epoch";
import { unitClassOf } from "~/design/units";
import type { HomeAssistant } from "./hass";

export type Sample = readonly [EpochMs, number];

interface StatisticValue {
  start: number;
  end: number;
  mean?: number | null;
  min?: number | null;
  max?: number | null;
}

export interface Statistic {
  start: EpochMs;
  end: EpochMs;
  mean?: number;
  min?: number;
  max?: number;
}

export type StatisticsPeriod = "5minute" | "hour";

const finite = (v: number | null | undefined) =>
  typeof v === "number" && Number.isFinite(v) ? v : undefined;

// The statistics of each entity, in the sensors' current units. Missing values are left out.
export const fetchStatistics = async (
  hass: HomeAssistant,
  entities: readonly string[],
  start: Temporal.Instant,
  period: StatisticsPeriod,
  types: readonly ("mean" | "min" | "max")[],
): Promise<Record<string, Statistic[]>> => {
  // HA keeps statistics in the unit they were recorded in. It converts them to the units we ask for.
  const units: Record<string, string> = {};
  for (const id of entities) {
    const unit = hass.states[id]?.attributes.unit_of_measurement;
    const unitClass = unitClassOf(unit);
    if (unitClass && unit) units[unitClass.name] ??= unit;
  }
  const result = await callWS<Record<string, StatisticValue[]>>(hass, {
    type: "recorder/statistics_during_period",
    start_time: start.toString(),
    statistic_ids: entities,
    period,
    types,
    ...(Object.keys(units).length > 0 ? { units } : {}),
  });
  return Object.fromEntries(
    entities.map((id) => [
      id,
      (result[id] ?? []).map((v) => {
        const mean = finite(v.mean);
        const min = finite(v.min);
        const max = finite(v.max);
        return {
          start: epochMs(v.start),
          end: epochMs(v.end),
          ...(mean === undefined ? {} : { mean }),
          ...(min === undefined ? {} : { min }),
          ...(max === undefined ? {} : { max }),
        };
      }),
    ]),
  );
};

const statistics = async (
  hass: HomeAssistant,
  entity: string,
  start: Temporal.Instant,
  step: Temporal.Duration,
): Promise<Sample[]> => {
  const period = Temporal.Duration.compare(step, { hours: 1 }) < 0 ? "5minute" : "hour";
  const result = await fetchStatistics(hass, [entity], start, period, ["mean"]);
  return (result[entity] ?? []).flatMap((v) =>
    v.mean === undefined ? [] : [[v.start, v.mean] as const],
  );
};

// HA's minimal history response: the state and when it was last updated, in seconds.
interface HistoryRow {
  s: string;
  lu: number;
}

export interface HistoryState {
  state: string;
  time: EpochMs;
}

// The recorded states of each entity. Like HA, each list starts with the state at `start`.
export const fetchHistory = async (
  hass: HomeAssistant,
  entities: readonly string[],
  start: Temporal.Instant,
  end?: Temporal.Instant,
): Promise<Record<string, HistoryState[]>> => {
  const result = await callWS<Record<string, HistoryRow[] | undefined>>(hass, {
    type: "history/history_during_period",
    start_time: start.toString(),
    ...(end ? { end_time: end.toString() } : {}),
    entity_ids: entities,
    minimal_response: true,
    no_attributes: true,
  });
  return Object.fromEntries(
    entities.map((id) => [
      id,
      (result[id] ?? []).map((r) => ({ state: r.s, time: epochMs(r.lu * 1000) })),
    ]),
  );
};

// The states that are numbers. Others, like `unavailable`, are left out.
export const numericSamples = (states: readonly HistoryState[]): Sample[] =>
  states.flatMap(({ state, time }) => {
    const v = parseFloat(state);
    return Number.isFinite(v) ? [[time, v] as const] : [];
  });

// Long-term statistics where the entity has them, recorded states otherwise.
// `step` is the finest time resolution the caller needs.
export const fetchSamples = async (
  hass: HomeAssistant,
  entity: string,
  start: Temporal.Instant,
  step: Temporal.Duration,
): Promise<Sample[]> => {
  const stats = await statistics(hass, entity, start, step);
  if (stats.length > 0) return stats;
  const history = await fetchHistory(hass, [entity], start);
  return numericSamples(history[entity] ?? []);
};

export interface Extremes {
  min: Sample;
  max: Sample;
}

// The lowest and the highest sample. The first one counts when several are equal.
export const extremesOf = (
  lows: readonly Sample[],
  highs: readonly Sample[] = lows,
): Extremes | null => {
  if (lows.length === 0 || highs.length === 0) return null;
  return {
    min: lows.reduce((a, b) => (b[1] < a[1] ? b : a)),
    max: highs.reduce((a, b) => (b[1] > a[1] ? b : a)),
  };
};

// HA only keeps the 5-minute statistics for some days.
const FINE_STATISTICS = Temporal.Duration.from({ hours: 48 });

// The extremes since `start`. Averages would hide short peaks, so this doesn't use them.
export const fetchExtremes = async (
  hass: HomeAssistant,
  entity: string,
  start: Temporal.Instant,
): Promise<Extremes | null> => {
  const age = start.until(Temporal.Now.instant());
  const period = Temporal.Duration.compare(age, FINE_STATISTICS) <= 0 ? "5minute" : "hour";
  const stats =
    (await fetchStatistics(hass, [entity], start, period, ["min", "max"]))[entity] ?? [];
  const extremes = extremesOf(
    stats.flatMap((s) => (s.min === undefined ? [] : [[s.start, s.min] as const])),
    stats.flatMap((s) => (s.max === undefined ? [] : [[s.start, s.max] as const])),
  );
  if (extremes) return extremes;
  const history = await fetchHistory(hass, [entity], start);
  return extremesOf(numericSamples(history[entity] ?? []));
};

// Averages the samples into `count` buckets of equal duration. Empty buckets are skipped.
export const bucket = (samples: Sample[], from: EpochMs, to: EpochMs, count: number): Sample[] => {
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
    if (counts[i]! > 0) out.push([epochMs(from + (i + 0.5) * size), sums[i]! / counts[i]!]);
  }
  return out;
};

// How to read a value between two samples. `hold` keeps the earlier value until the next sample,
// like HA's recorded states, which only change on updates. `linear` draws a straight line between them.
export type Interpolation = "hold" | "linear";

// The value at `at`. Null before the first sample.
export const valueAt = (
  samples: readonly Sample[],
  at: EpochMs,
  { interpolation = "hold" }: { interpolation?: Interpolation } = {},
): number | null => {
  let before: Sample | undefined;
  let after: Sample | undefined;
  for (const s of samples) {
    if (s[0] <= at) before = s;
    else {
      after = s;
      break;
    }
  }
  if (!before) return null;
  if (!after || interpolation === "hold") return before[1];
  const share = (at - before[0]) / (after[0] - before[0]);
  return before[1] + (after[1] - before[1]) * share;
};
