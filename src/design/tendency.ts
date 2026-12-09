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
