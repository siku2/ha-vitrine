import type { Period } from "./period";
import type { UnitClass } from "./units";

const FALLING = ["falling_slowly", "falling", "falling_quickly", "falling_very_quickly"] as const;
const RISING = ["rising_slowly", "rising", "rising_quickly", "rising_very_quickly"] as const;

export type Tendency = (typeof FALLING)[number] | "steady" | (typeof RISING)[number];

// The smallest changes that count as slowly, normal, quickly and very quickly, ascending.
export type TendencyLimits = readonly [number, number, number, number];

export const tendency = (change: number, limits: TendencyLimits): Tendency => {
  const [slowly, normal, quickly, veryQuickly] = change > 0 ? RISING : FALLING;
  const size = Math.abs(change);
  if (size >= limits[3]) return veryQuickly;
  if (size >= limits[2]) return quickly;
  if (size >= limits[1]) return normal;
  if (size >= limits[0]) return slowly;
  return "steady";
};

// Reads changes in one unit of a scale's class.
export interface TendencyReader {
  // Decimals that show a change of the smallest limit.
  readonly decimals: number;
  of(change: number): Tendency;
}

// Named tendencies for the change of a quantity over a fixed period.
export interface TendencyScale {
  readonly period: Period;
  // Tendencies that need attention.
  readonly alarming: ReadonlySet<Tendency>;
  // Null when the scale's unit class doesn't know `unit`.
  reader(unit: string | undefined): TendencyReader | null;
}

export interface TendencyScaleOptions<U extends string> {
  units: UnitClass<U>;
  // The unit of the limits.
  unit: U;
  period: Period;
  limits: TendencyLimits;
  alarming?: readonly Tendency[];
}

const decimalsFor = (size: number): number => Math.max(0, Math.ceil(-Math.log10(size) - 1e-9));

export const tendencyScale = <U extends string>({
  units,
  unit,
  period,
  limits,
  alarming = [],
}: TendencyScaleOptions<U>): TendencyScale => ({
  period,
  alarming: new Set(alarming),
  reader: (sensorUnit) => {
    if (!units.has(sensorUnit)) return null;
    const c = units.converter(sensorUnit);
    return {
      decimals: decimalsFor(c.from(limits[0], unit)),
      of: (change) => tendency(c.to(change, unit), limits),
    };
  },
});
