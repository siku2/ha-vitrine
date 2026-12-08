// Time spans that end now, for cards that show recent history.
export const PERIODS = ["1h", "24h", "7d"] as const;

export type Period = (typeof PERIODS)[number];

// In hours, because an instant can't be moved by calendar units like days.
const DURATIONS: Record<Period, Temporal.Duration> = {
  "1h": Temporal.Duration.from({ hours: 1 }),
  "24h": Temporal.Duration.from({ hours: 24 }),
  "7d": Temporal.Duration.from({ hours: 168 }),
};

export const periodDuration = (period: Period): Temporal.Duration => DURATIONS[period];

// The periods in the set, shortest first.
export const sortPeriods = (periods: ReadonlySet<Period>): Period[] =>
  PERIODS.filter((p) => periods.has(p));
