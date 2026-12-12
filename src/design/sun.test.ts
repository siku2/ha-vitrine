import { expect, test } from "vitest";
import { HORIZON, sunPath, sunPosition } from "./sun";

const GREENWICH = { latitude: 51.4769, longitude: -0.0005 };
const SYDNEY = { latitude: -33.8688, longitude: 151.2093 };
const TROMSO = { latitude: 69.6492, longitude: 18.9553 };

const at = (iso: string) => Temporal.Instant.from(iso);

test("stands due south at solar noon, as high as latitude and declination allow", () => {
  const path = sunPath(at("2024-06-21T12:00:00Z"), GREENWICH);
  const top = path.reduce((a, b) => (b.elevation > a.elevation ? b : a));
  expect(top.elevation).toBeCloseTo(90 - 51.4769 + 23.44, 1);
  expect(Math.abs(top.azimuth - 180)).toBeLessThan(2);
});

test("rises in the north-east and sets in the north-west at the June solstice", () => {
  // Published for London: sunrise at about 49 degrees, sunset at about 311 degrees.
  const up = sunPath(at("2024-06-21T12:00:00Z"), GREENWICH, 1).filter(
    (p) => p.elevation >= HORIZON,
  );
  expect(Math.abs(up[0]!.azimuth - 49)).toBeLessThan(0.5);
  expect(Math.abs(up.at(-1)!.azimuth - 311)).toBeLessThan(0.5);
});

test("stands in the north at noon in the southern hemisphere", () => {
  const { azimuth, elevation } = sunPosition(at("2024-12-21T01:50:00Z"), SYDNEY);
  expect(Math.min(azimuth, 360 - azimuth)).toBeLessThan(10);
  expect(elevation).toBeGreaterThan(75);
});

test("stays up during polar day and down during polar night", () => {
  expect(sunPath(at("2024-06-21T12:00:00Z"), TROMSO).every((p) => p.elevation > 0)).toBe(true);
  expect(sunPath(at("2024-12-21T12:00:00Z"), TROMSO).every((p) => p.elevation < 0)).toBe(true);
});

test("covers the day around the closest solar noon", () => {
  const path = sunPath(at("2024-06-21T23:00:00Z"), GREENWICH);
  expect(path).toHaveLength(289);
  const top = path.indexOf(path.reduce((a, b) => (b.elevation > a.elevation ? b : a)));
  expect(Math.abs(top - 144)).toBeLessThanOrEqual(1);
});

test("follows the equation of time: in early November, solar noon is about 16 minutes early", () => {
  const south = sunPosition(at("2024-11-03T11:44:00Z"), GREENWICH);
  expect(Math.abs(south.azimuth - 180)).toBeLessThan(0.3);
});
