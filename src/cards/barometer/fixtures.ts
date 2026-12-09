import { epochMs } from "~/design/epoch";
import { PRESSURE } from "~/design/units";
import type { HomeAssistant } from "~/ha/hass";
import type { Sample } from "~/ha/history";
import { fakeHass } from "~/testing/hass";

export const WEATHER = ["steady", "rising", "front", "storm"] as const;

export type Weather = (typeof WEATHER)[number];

export const PRESSURE_ID = "sensor.outdoor_pressure";

const HOUR = 3_600_000;
const STEP = 5 * 60_000;
const SPAN = 6 * HOUR;

// The pressure now in hPa, and how fast it changed in the last hours.
const SHAPES: Record<Weather, { now: number; perHour: number; hours: number }> = {
  steady: { now: 1016.4, perHour: 0, hours: 0 },
  rising: { now: 1022.1, perHour: 0.7, hours: 24 },
  front: { now: 1001.3, perHour: -1.3, hours: 18 },
  storm: { now: 984.6, perHour: -2.4, hours: 12 },
};

// In hPa. The air tide moves the pressure twice a day by a few tenths.
const pressureAt = (weather: Weather, hoursAgo: number): number => {
  const s = SHAPES[weather];
  const trend = s.perHour * Math.min(hoursAgo, s.hours);
  const tide = 0.4 * Math.sin((2 * Math.PI * hoursAgo) / 12);
  const noise = 0.05 * Math.sin(hoursAgo * 7.3) + 0.03 * Math.sin(hoursAgo * 19.1);
  return s.now - trend + tide + noise;
};

export interface BarometerFixture {
  weather: Weather;
  language: string;
  // Values in an unknown unit stay in hPa.
  unit?: string;
  unavailable?: boolean;
}

export const barometerHass = ({
  weather,
  language,
  unit = "hPa",
  unavailable = false,
}: BarometerFixture): HomeAssistant => {
  const to = Math.floor(Temporal.Now.instant().epochMilliseconds / STEP) * STEP;
  const pressure = PRESSURE.has(unit) ? PRESSURE.converter(unit) : null;
  const at = (hoursAgo: number) => {
    const hPa = pressureAt(weather, hoursAgo);
    return pressure ? pressure.from(hPa, "hPa") : hPa;
  };
  const samples: Sample[] = [];
  for (let t = to - SPAN; t <= to; t += STEP) samples.push([epochMs(t), at((to - t) / HOUR)]);
  return fakeHass({
    language,
    entities: [
      {
        id: PRESSURE_ID,
        state: unavailable ? "unavailable" : at(0).toFixed(2),
        name: "Outdoor pressure",
        unit,
        deviceClass: "atmospheric_pressure",
        stateClass: "measurement",
        samples,
      },
    ],
  });
};
