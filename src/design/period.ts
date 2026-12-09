// A time span that ends now, like "6h" or "7d", for cards that show recent history.
export type Period = `${number}${"h" | "d"}`;

const PATTERN = /^([1-9]\d*)([hd])$/;

export const isPeriod = (value: unknown): value is Period =>
  typeof value === "string" && PATTERN.test(value);

const parts = (period: Period) => {
  const [, count, unit] = PATTERN.exec(period)!;
  return { count: Number(count), unit: unit as "h" | "d" };
};

// In hours, because an instant can't be moved by calendar units like days.
export const periodDuration = (period: Period): Temporal.Duration => {
  const { count, unit } = parts(period);
  return Temporal.Duration.from({ hours: unit === "d" ? count * 24 : count });
};

export const sortPeriods = (periods: Iterable<Period>): Period[] =>
  [...periods].sort((a, b) => Temporal.Duration.compare(periodDuration(a), periodDuration(b)));

export const formatPeriod = (period: Period, locale: string): string => {
  const { count, unit } = parts(period);
  return new Intl.DurationFormat(locale, { style: "narrow" }).format(
    unit === "d" ? { days: count } : { hours: count },
  );
};

// Choices for config forms. Other periods work in YAML.
export const COMMON_PERIODS: readonly Period[] = ["1h", "3h", "6h", "12h", "24h", "3d", "7d"];
