export const TENDENCIES = [
  "falling_very_quickly",
  "falling_quickly",
  "falling",
  "falling_slowly",
  "steady",
  "rising_slowly",
  "rising",
  "rising_quickly",
  "rising_very_quickly",
] as const;

export type Tendency = (typeof TENDENCIES)[number];

// The smallest changes that count as slowly, normal, quickly and very quickly, ascending.
export type TendencyLimits = readonly [number, number, number, number];

export const tendency = (change: number, limits: TendencyLimits): Tendency => {
  const rate = limits.filter((limit) => Math.abs(change) >= limit).length;
  const steady = TENDENCIES.indexOf("steady");
  return TENDENCIES[change > 0 ? steady + rate : steady - rate]!;
};
