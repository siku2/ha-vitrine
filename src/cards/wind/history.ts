import { type EpochMs, toEpochMs, toInstant } from "~/design/epoch";
import type { HomeAssistant } from "~/ha/hass";
import { type HistoryState, fetchHistory, numericSamples } from "~/ha/history";
import type { WindSpan } from "./wind";

export interface WindEntities {
  direction: string;
  speed: string;
  gust?: string;
}

export interface WindHistory {
  start: Temporal.Instant;
  end: Temporal.Instant;
  // By entity. Each list starts with the state at `start`.
  states: Record<string, HistoryState[]>;
}

const ids = (e: WindEntities) => [e.direction, e.speed, ...(e.gust ? [e.gust] : [])];

// Drops the states before `start`, except the one that was current at `start`.
const trim = (states: readonly HistoryState[], start: EpochMs): HistoryState[] => {
  let first = -1;
  while (first + 1 < states.length && states[first + 1]!.time <= start) first++;
  if (first === -1) return [...states];
  return [{ state: states[first]!.state, time: start }, ...states.slice(first + 1)];
};

// The states of the period that ends now. With `previous`, it only loads the states since then.
export const loadWindHistory = async (
  hass: HomeAssistant,
  entities: WindEntities,
  period: Temporal.Duration,
  previous?: WindHistory,
): Promise<WindHistory> => {
  const end = Temporal.Now.instant();
  const start = end.subtract(period);
  const from = previous && Temporal.Instant.compare(previous.end, start) > 0 ? previous : undefined;
  const loaded = await fetchHistory(hass, ids(entities), from?.end ?? start, end);
  const states = Object.fromEntries(
    ids(entities).map((id) => {
      const fresh = loaded[id] ?? [];
      // The new list starts with the state at `from.end`, which `from` already has.
      const all = from
        ? [...(from.states[id] ?? []), ...fresh.filter((s) => s.time > toEpochMs(from.end))]
        : fresh;
      return [id, trim(all, toEpochMs(start))];
    }),
  );
  return { start, end, states };
};

const numeric = (state: string): number | null => {
  const v = parseFloat(state);
  return Number.isFinite(v) ? v : null;
};

// The times with both a direction and a speed. States like `unavailable` leave a gap.
export const windSpans = (history: WindHistory, entities: WindEntities): WindSpan[] => {
  const events = [
    ...(history.states[entities.direction] ?? []).map((s) => ({ ...s, direction: true })),
    ...(history.states[entities.speed] ?? []).map((s) => ({ ...s, direction: false })),
  ].sort((a, b) => a.time - b.time);
  const spans: WindSpan[] = [];
  let direction: number | null = null;
  let speed: number | null = null;
  events.forEach((e, i) => {
    if (e.direction) direction = numeric(e.state);
    else speed = numeric(e.state);
    const next = events[i + 1]?.time ?? toEpochMs(history.end);
    if (direction !== null && speed !== null && next > e.time) {
      spans.push({ direction, speed, duration: next - e.time });
    }
  });
  return spans;
};

// The highest gust, or speed without a gust sensor. The state at `start` may be older, so it doesn't count.
export const windPeak = (history: WindHistory, entities: WindEntities) => {
  const states = history.states[entities.gust ?? entities.speed] ?? [];
  let peak: { value: number; time: EpochMs } | undefined;
  for (const [time, value] of numericSamples(states)) {
    if (time > toEpochMs(history.start) && (!peak || value > peak.value)) peak = { value, time };
  }
  return peak && { value: peak.value, time: toInstant(peak.time) };
};
