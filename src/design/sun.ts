// The sun's position from the Astronomical Almanac's low-precision formulas, good to about 0.01 degrees.
// Bearings are clockwise from north, elevations above the horizon, both in degrees.
// HA gives the current position and the times. This only fills in the path over the day.

export interface SunPosition {
  azimuth: number;
  elevation: number;
}

export interface Place {
  latitude: number;
  longitude: number;
}

// The sun is up while its center is above this, for refraction and its radius. HA uses the same.
export const HORIZON = -0.833;

const RAD = Math.PI / 180;
const sin = (deg: number) => Math.sin(deg * RAD);
const cos = (deg: number) => Math.cos(deg * RAD);
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
// Noon on 1 January 2000, in epoch milliseconds.
const J2000 = 946_728_000_000;

// Declination and the equation of time in minutes, from the Astronomical Almanac's low-precision formulas.
const orbit = (ms: number) => {
  // Days since noon on 1 January 2000.
  const n = (ms - J2000) / DAY;
  const l = 280.46 + 0.9856474 * n;
  const g = 357.528 + 0.9856003 * n;
  const longitude = l + 1.915 * sin(g) + 0.02 * sin(2 * g);
  const obliquity = 23.439 - 0.0000004 * n;
  const ascension = Math.atan2(cos(obliquity) * sin(longitude), cos(longitude)) / RAD;
  const declination = Math.asin(sin(obliquity) * sin(longitude)) / RAD;
  // Mean minus true position, in degrees of 4 minutes each.
  const equation = 4 * (((((l - ascension) % 360) + 540) % 360) - 180);
  return { declination, equation };
};

// Degrees west of the sun's meridian. Zero at solar noon.
const hourAngle = (ms: number, longitude: number, equation: number) => {
  const minutes = ((((ms % DAY) + DAY) % DAY) / MINUTE + equation + 4 * longitude + 1440) % 1440;
  return minutes / 4 - 180;
};

export const sunPosition = (at: Temporal.Instant, place: Place): SunPosition => {
  const ms = at.epochMilliseconds;
  const { declination, equation } = orbit(ms);
  const h = hourAngle(ms, place.longitude, equation);
  const lat = place.latitude;
  const elevation =
    Math.asin(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(h)) / RAD;
  const azimuth =
    Math.atan2(sin(h), cos(h) * sin(lat) - Math.tan(declination * RAD) * cos(lat)) / RAD + 180;
  return { azimuth: azimuth % 360, elevation };
};

// Every `step` minutes from the solar midnight before to the one after the solar noon closest to `at`.
export const sunPath = (at: Temporal.Instant, place: Place, step = 5): SunPosition[] => {
  const ms = at.epochMilliseconds;
  const noon = ms - hourAngle(ms, place.longitude, orbit(ms).equation) * 4 * MINUTE;
  return Array.from({ length: Math.round(1440 / step) + 1 }, (_, i) =>
    sunPosition(
      Temporal.Instant.fromEpochMilliseconds(Math.round(noon - DAY / 2 + i * step * MINUTE)),
      place,
    ),
  );
};
