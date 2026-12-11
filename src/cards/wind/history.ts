import { type EpochMs, toEpochMs, toInstant } from "~/design/epoch";
import type { HomeAssistant } from "~/ha/hass";
import {
  type HistoryState,
  type Statistic,
  type StatisticsPeriod,
  fetchHistory,
  fetchStatistics,
} from "~/ha/history";
import type { WindSpan } from "./wind";

export interface WindEntities {
  direction: string;
  speed: string;
  gust?: string;
}

// A value from the time on. Null is a gap, like `unavailable`.
export interface Reading {
  time: EpochMs;
  value: number | null;
}

// Each series starts with the value at `start`. With statistics, they hold one reading per bucket.
export interface WindHistory {
  start: Temporal.Instant;
  end: Temporal.Instant;
  // The mean of each bucket with statistics.
  direction: Reading[];
  speed: Reading[];
  // The gust, or the speed without a gust sensor. The highest value of each bucket with statistics.
  peak: Reading[];
}

type Series = "direction" | "speed" | "peak";

// Raw history grows with how often the sensors update. Beyond an hour it can take seconds to load.
const RAW_UNTIL = Temporal.Duration.from({ hours: 1 });
// Beyond this, 5-minute buckets get too many, and HA only keeps them for 10 days by default.
const FIVE_MINUTES_UNTIL = Temporal.Duration.from({ hours: 48 });

const ids = (e: WindEntities): Record<Series, string> => ({
  direction: e.direction,
  speed: e.speed,
  peak: e.gust ?? e.speed,
});

const unique = (e: WindEntities) => [...new Set(Object.values(ids(e)))];

const readings = (states: readonly HistoryState[]): Reading[] =>
  states.map(({ state, time }) => {
    const v = parseFloat(state);
    return { time, value: Number.isFinite(v) ? v : null };
  });

// Drops the readings before `start`, except the one that was current at `start`.
const trim = (series: readonly Reading[], start: EpochMs): Reading[] => {
  let first = -1;
  while (first + 1 < series.length && series[first + 1]!.time <= start) first++;
  if (first === -1) return [...series];
  return [{ value: series[first]!.value, time: start }, ...series.slice(first + 1)];
};

// With `previous`, it only loads the states since then.
const loadRaw = async (
  hass: HomeAssistant,
  entities: WindEntities,
  start: Temporal.Instant,
  end: Temporal.Instant,
  previous?: WindHistory,
): Promise<WindHistory> => {
  const from = previous && Temporal.Instant.compare(previous.end, start) > 0 ? previous : undefined;
  const loaded = await fetchHistory(hass, unique(entities), from?.end ?? start, end);
  const series = (name: Series) => {
    const fresh = readings(loaded[ids(entities)[name]] ?? []);
    // The fresh list starts with the value at `from.end`, which `from` already has.
    const all = from
      ? [...from[name], ...fresh.filter((r) => r.time > toEpochMs(from.end))]
      : fresh;
    return trim(all, toEpochMs(start));
  };
  return {
    start,
    end,
    direction: series("direction"),
    speed: series("speed"),
    peak: series("peak"),
  };
};

// A missing bucket leaves a gap.
const bucketReadings = (rows: readonly Statistic[], value: "mean" | "max", until: EpochMs) => {
  const out: Reading[] = [];
  let end: EpochMs | undefined;
  for (const row of rows) {
    const v = row[value];
    if (row.start >= until || v === undefined) continue;
    if (end !== undefined && row.start > end) out.push({ time: end, value: null });
    out.push({ time: row.start, value: v });
    end = row.end;
  }
  return out;
};

// The raw states since the last full bucket follow the statistics. Null if an entity has none.
const loadStatistics = async (
  hass: HomeAssistant,
  entities: WindEntities,
  start: Temporal.Instant,
  end: Temporal.Instant,
  period: StatisticsPeriod,
): Promise<WindHistory | null> => {
  const stats = await fetchStatistics(hass, unique(entities), start, period, ["mean", "max"]);
  const ends = unique(entities).map((id) => stats[id]?.at(-1)?.end);
  if (ends.some((e) => e === undefined)) return null;
  const tail = Math.min(...(ends as EpochMs[])) as EpochMs;
  const recent = await fetchHistory(hass, unique(entities), toInstant(tail), end);
  const series = (name: Series, value: "mean" | "max") => {
    const id = ids(entities)[name];
    return [...bucketReadings(stats[id]!, value, tail), ...readings(recent[id] ?? [])];
  };
  return {
    start,
    end,
    direction: series("direction", "mean"),
    speed: series("speed", "mean"),
    peak: series("peak", "max"),
  };
};

// The period that ends now.
export const loadWindHistory = async (
  hass: HomeAssistant,
  entities: WindEntities,
  period: Temporal.Duration,
  previous?: WindHistory,
): Promise<WindHistory> => {
  const end = Temporal.Now.instant();
  const start = end.subtract(period);
  const statistics =
    Temporal.Duration.compare(period, RAW_UNTIL) > 0
      ? await loadStatistics(
          hass,
          entities,
          start,
          end,
          Temporal.Duration.compare(period, FIVE_MINUTES_UNTIL) > 0 ? "hour" : "5minute",
        )
      : null;
  return statistics ?? loadRaw(hass, entities, start, end, previous);
};

// The times with both a direction and a speed.
export const windSpans = (history: WindHistory): WindSpan[] => {
  const { direction: d, speed: s } = history;
  const spans: WindSpan[] = [];
  let direction: number | null = null;
  let speed: number | null = null;
  let since: number | undefined;
  let i = 0;
  let j = 0;
  const add = (until: number) => {
    if (since !== undefined && direction !== null && speed !== null && until > since) {
      spans.push({ direction, speed, duration: until - since });
    }
  };
  while (i < d.length || j < s.length) {
    const time = Math.min(d[i]?.time ?? Infinity, s[j]?.time ?? Infinity);
    add(time);
    while (d[i]?.time === time) direction = d[i++]!.value;
    while (s[j]?.time === time) speed = s[j++]!.value;
    since = time;
  }
  add(toEpochMs(history.end));
  return spans;
};

// The value at `start` may be older, so it doesn't count.
export const windPeak = (history: WindHistory) => {
  let peak: Reading | undefined;
  for (const r of history.peak) {
    if (r.value === null || r.time <= toEpochMs(history.start)) continue;
    if (!peak || r.value > peak.value!) peak = r;
  }
  return peak && { value: peak.value!, time: toInstant(peak.time) };
};
