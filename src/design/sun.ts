// The sun's position from NOAA's solar calculator equations, which are good to about a minute of arc.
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

// Declination and the equation of time in minutes.
const orbit = (ms: number) => {
  const t = (ms / DAY + 2440587.5 - 2451545) / 36525;
  const l0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const center =
    sin(m) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    sin(2 * m) * (0.019993 - 0.000101 * t) +
    sin(3 * m) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const longitude = l0 + center - 0.00569 - 0.00478 * sin(omega);
  const obliquity =
    23 +
    (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60 +
    0.00256 * cos(omega);
  const declination = Math.asin(sin(obliquity) * sin(longitude)) / RAD;
  const y = Math.tan((obliquity / 2) * RAD) ** 2;
  const equation =
    (4 / RAD) *
    (y * sin(2 * l0) -
      2 * e * sin(m) +
      4 * e * y * sin(m) * cos(2 * l0) -
      0.5 * y * y * sin(4 * l0) -
      1.25 * e * e * sin(2 * m));
  return { declination, equation };
};

// Degrees west of the sun's meridian. Zero at solar noon.
const hourAngle = (ms: number, longitude: number, equation: number) => {
  const minutes = ((((ms % DAY) + DAY) % DAY) / MINUTE + equation + 4 * longitude) % 1440;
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
