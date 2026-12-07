import type { EntityRegistryEntry, HassEntity, HomeAssistant } from "../src/ha/hass";

interface Sensor {
  key: string;
  deviceClass?: string;
  unit?: string;
  value: number;
  // Relative size of the simulated changes over a day.
  swing: number;
  category?: "diagnostic";
}

const WAVE_PLUS: Sensor[] = [
  { key: "radon", deviceClass: "radon", unit: "Bq/m³", value: 156, swing: 0.4 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 19.8, swing: 0.05 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 43, swing: 0.1 },
  { key: "carbon_dioxide", deviceClass: "carbon_dioxide", unit: "ppm", value: 1468, swing: 0.3 },
  { key: "pressure", deviceClass: "atmospheric_pressure", unit: "mbar", value: 982.0, swing: 0.005 },
  { key: "vocs", deviceClass: "volatile_organic_compounds_parts", unit: "ppb", value: 129, swing: 0.5 },
  { key: "battery", deviceClass: "battery", unit: "%", value: 83, swing: 0, category: "diagnostic" },
];

const WAVE: Sensor[] = [
  { key: "radon", deviceClass: "radon", unit: "Bq/m³", value: 202, swing: 0.3 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 20.7, swing: 0.05 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 44, swing: 0.1 },
];

const WAVE_MINI: Sensor[] = [
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 5.1, swing: 0.3 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 71, swing: 0.1 },
  { key: "vocs", deviceClass: "volatile_organic_compounds_parts", unit: "ppb", value: 824, swing: 0.4 },
];

const RADON_2900: Sensor[] = [
  { key: "radon_1_day_average", deviceClass: "radon", unit: "Bq/m³", value: 278, swing: 0.25 },
  { key: "radon_longterm_average", deviceClass: "radon", unit: "Bq/m³", value: 232, swing: 0.02 },
  { key: "temperature", deviceClass: "temperature", unit: "°C", value: 19.2, swing: 0.03 },
  { key: "humidity", deviceClass: "humidity", unit: "%", value: 48, swing: 0.05 },
];

const OUTSIDE: Sensor[] = [{ key: "pressure", deviceClass: "atmospheric_pressure", unit: "hPa", value: 1039.49, swing: 0.01 }];

export const DEVICES: Record<string, { name: string; sensors: Sensor[] }> = {
  stubli: { name: "Stübli", sensors: WAVE_PLUS },
  gang_eg: { name: "Erdgeschoss", sensors: WAVE },
  wintergarten: { name: "Wintergarten", sensors: WAVE_MINI },
  keller: { name: "Keller", sensors: RADON_2900 },
  weather: { name: "Weather station", sensors: OUTSIDE },
};

const decimals = (v: number): number => (Number.isInteger(v) ? 0 : (String(v).split(".")[1]?.length ?? 0));

// A smooth random walk that ends at `value`, the same for every render.
const series = (seed: number, value: number, swing: number, from: number, to: number): [number, number][] => {
  const step = 5 * 60_000;
  const out: [number, number][] = [];
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647 - 0.5;
  };
  let v = 0;
  let dv = 0;
  for (let t = to; t >= from; t -= step) {
    out.push([t, value * (1 + v)]);
    dv = dv * 0.97 + rand() * swing * 0.01;
    v = Math.max(-0.8, Math.min(0.8, v + dv));
  }
  return out.reverse();
};

const entity = (id: string, name: string, s: Sensor, value: number): HassEntity => ({
  entity_id: id,
  state: value.toFixed(decimals(s.value)),
  attributes: {
    friendly_name: name,
    state_class: "measurement",
    ...(s.unit ? { unit_of_measurement: s.unit } : {}),
    ...(s.deviceClass ? { device_class: s.deviceClass } : {}),
    ...(s.deviceClass === "radon" ? { icon: "mdi:radioactive" } : {}),
  },
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

export interface AirOptions {
  language: string;
  unavailable?: string;
}

export const airHass = ({ language, unavailable }: AirOptions): HomeAssistant => {
  const states: Record<string, HassEntity> = {};
  const entities: Record<string, EntityRegistryEntry> = {};
  const devices: HomeAssistant["devices"] = {};
  const histories = new Map<string, [number, number][]>();
  const to = Date.now();
  let seed = 1;
  for (const [device, { name, sensors }] of Object.entries(DEVICES)) {
    devices[device] = { id: device, name };
    for (const s of sensors) {
      const id = `sensor.${device}_${s.key}`;
      const points = series(seed++ * 7919, s.value, s.swing, to - 7 * 24 * 3_600_000, to);
      histories.set(id, points);
      states[id] = entity(id, `${name} ${s.key.replace(/_/g, " ")}`, s, s.value);
      if (id === unavailable) states[id] = { ...states[id]!, state: "unavailable" };
      entities[id] = {
        entity_id: id,
        device_id: device,
        entity_category: s.category ?? null,
        display_precision: decimals(s.value),
      };
    }
  }
  return {
    language,
    locale: { language },
    states,
    entities,
    devices,
    callWS: async <T>(msg: { type: string; [key: string]: unknown }) => {
      if (msg.type !== "recorder/statistics_during_period") return {} as T;
      const ids = msg.statistic_ids as string[];
      const start = Date.parse(msg.start_time as string);
      const out: Record<string, { start: number; mean: number }[]> = {};
      for (const id of ids) {
        out[id] = (histories.get(id) ?? []).filter(([t]) => t >= start).map(([t, v]) => ({ start: t, mean: v }));
      }
      return out as T;
    },
  };
};
