const TO_METERS_PER_SECOND: Record<string, number> = {
  "m/s": 1,
  "km/h": 1 / 3.6,
  mph: 0.44704,
  kn: 0.514444,
  "ft/s": 0.3048,
};

// Speeds without a known unit are taken as m/s.
export const toMetersPerSecond = (value: number, unit: string | undefined): number =>
  value * (TO_METERS_PER_SECOND[unit ?? "m/s"] ?? 1);

export const fromMetersPerSecond = (value: number, unit: string | undefined): number =>
  value / (TO_METERS_PER_SECOND[unit ?? "m/s"] ?? 1);

export const BEAUFORT_FORCES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export type Beaufort = (typeof BEAUFORT_FORCES)[number];

// Lower limits of Beaufort 1 to 12 in m/s.
const LIMITS = [0.5, 1.5, 3.3, 5.5, 7.9, 10.7, 13.8, 17.1, 20.7, 24.4, 28.4, 32.6];

export const beaufort = (metersPerSecond: number): Beaufort => {
  const i = LIMITS.findIndex((limit) => metersPerSecond < limit);
  return (i === -1 ? 12 : i) as Beaufort;
};

// The lowest speed of a force in m/s.
export const beaufortMinimum = (force: Beaufort): number => (force === 0 ? 0 : LIMITS[force - 1]!);

// The 16 compass points, clockwise from north.
export const COMPASS_POINTS = [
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

export type CompassPoint = (typeof COMPASS_POINTS)[number];

// The index of the compass point closest to a bearing in degrees.
export const compassIndex = (bearing: number): number => {
  const n = COMPASS_POINTS.length;
  return Math.round((((bearing % 360) + 360) % 360) / (360 / n)) % n;
};

export const compassPoint = (bearing: number): CompassPoint =>
  COMPASS_POINTS[compassIndex(bearing)]!;
