import {
  type Beaufort,
  COMPASS_POINTS,
  beaufortMinimum,
  compassIndex,
  fromMetersPerSecond,
} from "~/design/wind";

export const SECTORS = COMPASS_POINTS.length;

// Bands start at these forces. Below the first one is calm.
export const DEFAULT_BANDS: readonly Beaufort[] = [1, 3, 5];

// The lowest speed of each band in the speed sensor's unit.
export const bandMinimums = (bands: Iterable<Beaufort>, unit: string | undefined): number[] =>
  [...bands]
    .sort((a, b) => a - b)
    .map((force) => fromMetersPerSecond(beaufortMinimum(force), unit));

// How long the wind blew from a direction at a speed, in ms.
export interface WindSpan {
  direction: number;
  speed: number;
  duration: number;
}

export interface Rose {
  // shares[sector][band] as a part of the whole time. Calm has no direction.
  shares: number[][];
  calm: number;
  // The largest share of a sector.
  max: number;
}

// Null without any time with both a direction and a speed.
export const buildRose = (spans: readonly WindSpan[], minimums: readonly number[]): Rose | null => {
  const total = spans.reduce((sum, s) => sum + s.duration, 0);
  if (total <= 0) return null;
  const shares = Array.from({ length: SECTORS }, () => minimums.map(() => 0));
  let calm = 0;
  for (const s of spans) {
    // The minimums are sorted. The number of them at or below the speed gives the band.
    const band = minimums.filter((min) => s.speed >= min).length - 1;
    if (band === -1) calm += s.duration;
    else shares[compassIndex(s.direction)]![band]! += s.duration / total;
  }
  const max = Math.max(...shares.map((row) => row.reduce((a, b) => a + b, 0)));
  return { shares, calm: calm / total, max };
};

// The sector with the most wind, or null without any wind.
export const prevailing = (rose: Rose): number | null => {
  const totals = rose.shares.map((row) => row.reduce((a, b) => a + b, 0));
  const max = Math.max(...totals);
  return max > 0 ? totals.indexOf(max) : null;
};
