import { epochMs } from "~/design/epoch";
import type { HomeAssistant } from "~/ha/hass";
import { type FakeEntity, fakeHass } from "~/testing/hass";
import type { Sample } from "~/ha/history";

interface Sensor {
  key: string;
  deviceClass?: string;
  unit?: string;
  value: number;
  // Relative size of the simulated changes over a day.
  swing: number;
  category?: "diagnostic";
}

const FULL: Sensor[] = [
  { key: "radon", deviceClass: "radon", unit: "Bq/m³", value: 132, swing: 0.4 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 21.4, swing: 0.05 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 38, swing: 0.1 },
  { key: "carbon_dioxide", deviceClass: "carbon_dioxide", unit: "ppm", value: 1240, swing: 0.3 },
  {
    key: "pressure",
    deviceClass: "atmospheric_pressure",
    unit: "mbar",
    value: 968.0,
    swing: 0.005,
  },
  {
    key: "vocs",
    deviceClass: "volatile_organic_compounds_parts",
    unit: "ppb",
    value: 310,
    swing: 0.5,
  },
  {
    key: "battery",
    deviceClass: "battery",
    unit: "%",
    value: 67,
    swing: 0,
    category: "diagnostic",
  },
];

const BASIC: Sensor[] = [
  { key: "radon", deviceClass: "radon", unit: "Bq/m³", value: 118, swing: 0.3 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 22.1, swing: 0.05 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 52, swing: 0.1 },
];

const NO_RADON: Sensor[] = [
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 12.6, swing: 0.3 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 64, swing: 0.1 },
  {
    key: "vocs",
    deviceClass: "volatile_organic_compounds_parts",
    unit: "ppb",
    value: 640,
    swing: 0.4,
  },
];

const RADON_TWO_AVERAGES: Sensor[] = [
  { key: "radon_1_day_average", deviceClass: "radon", unit: "Bq/m³", value: 241, swing: 0.25 },
  { key: "radon_longterm_average", deviceClass: "radon", unit: "Bq/m³", value: 205, swing: 0.02 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 17.3, swing: 0.03 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 57, swing: 0.05 },
];

export const DEVICES: Record<string, { name: string; sensors: Sensor[] }> = {
  living_room: { name: "Living room", sensors: FULL },
  hallway: { name: "Hallway", sensors: BASIC },
  greenhouse: { name: "Greenhouse", sensors: NO_RADON },
  workshop: { name: "Workshop", sensors: RADON_TWO_AVERAGES },
};

const decimals = (v: number): number =>
  Number.isInteger(v) ? 0 : (String(v).split(".")[1]?.length ?? 0);

// A smooth random walk that ends at `value`, the same for every render.
const series = (seed: number, value: number, swing: number, from: number, to: number): Sample[] => {
  const step = 5 * 60_000;
  const out: Sample[] = [];
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647 - 0.5;
  };
  let v = 0;
  let dv = 0;
  for (let t = to; t >= from; t -= step) {
    out.push([epochMs(t), value * (1 + v)]);
    dv = dv * 0.97 + rand() * swing * 0.01;
    v = Math.max(-0.8, Math.min(0.8, v + dv));
  }
  return out.reverse();
};

export interface AirOptions {
  language: string;
  unavailable?: string;
}

export const airHass = ({ language, unavailable }: AirOptions): HomeAssistant => {
  const to = Temporal.Now.instant().epochMilliseconds;
  let seed = 1;
  const entities = Object.entries(DEVICES).flatMap(([device, { name, sensors }]) =>
    sensors.map((s): FakeEntity => {
      const id = `sensor.${device}_${s.key}`;
      return {
        id,
        state: id === unavailable ? "unavailable" : s.value.toFixed(decimals(s.value)),
        name: `${name} ${s.key.replace(/_/g, " ")}`,
        unit: s.unit,
        deviceClass: s.deviceClass,
        stateClass: "measurement",
        icon: s.deviceClass === "radon" ? "mdi:radioactive" : undefined,
        device,
        category: s.category,
        samples: series(seed++ * 7919, s.value, s.swing, to - 7 * 24 * 3_600_000, to),
      };
    }),
  );
  const devices = Object.fromEntries(Object.entries(DEVICES).map(([id, { name }]) => [id, name]));
  return fakeHass({ language, entities, devices });
};

export const ENTITY_IDS = Object.entries(DEVICES).flatMap(([device, { sensors }]) =>
  sensors.map((s) => `sensor.${device}_${s.key}`),
);
