const TO_METERS_PER_SECOND: Record<string, number> = {
  "m/s": 1,
  "km/h": 1 / 3.6,
  mph: 0.44704,
  kn: 0.514444,
  "ft/s": 0.3048,
};

// Upper limits of Beaufort 0 to 11 in m/s.
const BEAUFORT = [0.5, 1.5, 3.3, 5.5, 7.9, 10.7, 13.8, 17.1, 20.7, 24.4, 28.4, 32.6];

export const toMetersPerSecond = (value: number, unit: string | undefined): number =>
  value * (TO_METERS_PER_SECOND[unit ?? "m/s"] ?? 1);

export const fromMetersPerSecond = (value: number, unit: string | undefined): number =>
  value / (TO_METERS_PER_SECOND[unit ?? "m/s"] ?? 1);

export type Beaufort = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export const beaufort = (speed: number): Beaufort => {
  const i = BEAUFORT.findIndex((limit) => speed < limit);
  return (i === -1 ? 12 : i) as Beaufort;
};

export const defaultBands = (unit: string | undefined): number[] =>
  [BEAUFORT[0]!, BEAUFORT[2]!, BEAUFORT[4]!].map((limit) =>
    Math.max(1, Math.round(fromMetersPerSecond(limit, unit))),
  );

// The 16 compass directions, clockwise from north.
export const DIRECTIONS = [
  "n",
  "nne",
  "ne",
  "ene",
  "e",
  "ese",
  "se",
  "sse",
  "s",
  "ssw",
  "sw",
  "wsw",
  "w",
  "wnw",
  "nw",
  "nnw",
] as const;

export type Direction = (typeof DIRECTIONS)[number];

export const SECTORS = DIRECTIONS.length;

export const sector = (deg: number): number =>
  Math.round((((deg % 360) + 360) % 360) / (360 / SECTORS)) % SECTORS;

export interface Rose {
  // shares[sector][band - 1] as a part of all samples. Band 0 is calm and has no direction.
  shares: number[][];
  calm: number;
  max: number;
}

export interface WindSample {
  direction: number;
  speed: number;
}

export const buildRose = (samples: WindSample[], bands: number[]): Rose => {
  const shares = Array.from({ length: SECTORS }, () =>
    Array.from({ length: bands.length }, () => 0),
  );
  let calm = 0;
  for (const s of samples) {
    const i = bands.findIndex((limit) => s.speed < limit);
    const band = i === -1 ? bands.length : i;
    if (band === 0) calm++;
    else shares[sector(s.direction)]![band - 1]! += 1;
  }
  const n = samples.length || 1;
  for (const row of shares) for (let b = 0; b < row.length; b++) row[b]! /= n;
  const max = Math.max(...shares.map((row) => row.reduce((a, b) => a + b, 0)), 0);
  return { shares, calm: calm / n, max };
};
