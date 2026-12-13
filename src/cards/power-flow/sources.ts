import { ENERGY, POWER } from "~/design/units";
import { type EnergyPrefs, sourcesOf } from "~/ha/energy";
import { readNumber, readQuantity } from "~/ha/entity";
import type { HomeAssistant } from "~/ha/hass";
import type { PowerFlowConfig, ProducerConfig } from "./config";

interface Term {
  entity: string;
  sign: 1 | -1;
}

// A sum of power sensors. Grid is positive for import, battery is positive for charging.
export interface Meter {
  terms: Term[];
}

// A battery level. Batteries count by their capacity, in kWh or from a sensor, when all of them have one.
interface Soc {
  entity: string;
  capacity?: number | string;
}

export interface Device {
  entity: string;
  name?: string;
}

// The sensors the card reads, from the card config with the energy dashboard as fallback.
export interface Sources {
  producers: ProducerConfig[];
  grid?: Meter;
  battery?: Meter;
  soc: Soc[];
  house?: string;
  devices: Device[];
  // The energy dashboard may have sources whose power is unknown, so the balance can't be calculated.
  incomplete: boolean;
}

const meter = (terms: Term[]): Meter | undefined => (terms.length > 0 ? { terms } : undefined);

export const resolveSources = (c: PowerFlowConfig, prefs: EnergyPrefs | undefined): Sources => {
  const solar = sourcesOf(prefs, "solar").filter((s) => s.stat_rate);
  const grid = sourcesOf(prefs, "grid").filter((s) => s.stat_rate);
  const batteries = sourcesOf(prefs, "battery");
  // Sources set up for energy only, without a power sensor.
  const unmeasured = (type: "solar" | "grid" | "battery") =>
    sourcesOf(prefs, type).some((s) => !s.stat_rate);
  const home = sourcesOf(prefs, "home").find((s) => s.stat_rate);
  return {
    producers: c.producers ?? solar.map((s) => ({ entity: s.stat_rate!, name: s.name })),
    grid: meter(
      c.grid ? [{ entity: c.grid, sign: 1 }] : grid.map((s) => ({ entity: s.stat_rate!, sign: 1 })),
    ),
    battery: meter(
      c.battery
        ? [{ entity: c.battery, sign: 1 }]
        : batteries.filter((s) => s.stat_rate).map((s) => ({ entity: s.stat_rate!, sign: -1 })),
    ),
    // Sensors from the energy dashboard only fill in for sensors that come from there too.
    soc: c.battery_level
      ? [{ entity: c.battery_level }]
      : c.battery
        ? []
        : batteries
            .filter((s) => s.stat_soc)
            .map((s) => ({ entity: s.stat_soc!, capacity: s.entity_capacity ?? s.capacity })),
    house: c.house ?? (c.grid || c.battery ? undefined : home?.stat_rate),
    // Nested devices are already part of their parent, so only top-level devices count.
    devices: (prefs?.device_consumption ?? [])
      .filter((d) => d.stat_rate && !d.included_in_stat)
      .map((d) => ({ entity: d.stat_rate!, name: d.name })),
    incomplete: prefs
      ? (!c.producers && unmeasured("solar")) ||
        (!c.grid && unmeasured("grid")) ||
        (!c.battery && unmeasured("battery"))
      : !c.producers || !c.grid || !c.battery,
  };
};

export const sourceEntities = (s: Sources): string[] => [
  ...s.producers.map((p) => p.entity),
  ...(s.grid?.terms ?? []).map((t) => t.entity),
  ...(s.battery?.terms ?? []).map((t) => t.entity),
  ...s.soc.flatMap((x) => [x.entity, ...(typeof x.capacity === "string" ? [x.capacity] : [])]),
  ...(s.house ? [s.house] : []),
  ...s.devices.map((d) => d.entity),
];

// Power in W, or null if any sensor is unavailable.
export const readMeter = (hass: HomeAssistant, m: Meter): number | null => {
  let sum = 0;
  for (const t of m.terms) {
    const power = readQuantity(hass, t.entity, POWER, "W");
    if (power === null) return null;
    sum += t.sign * power;
  }
  return sum;
};

// The charge of all batteries, weighted by capacity. Unavailable batteries are left out.
const capacityOf = (hass: HomeAssistant, s: Soc): number | null => {
  const kWh =
    typeof s.capacity === "string" ? readQuantity(hass, s.capacity, ENERGY, "kWh") : s.capacity;
  return kWh !== undefined && kWh !== null && kWh > 0 ? kWh : null;
};

export const readSoc = (hass: HomeAssistant, soc: Soc[]): number | null => {
  const read = soc.flatMap((s) => {
    const value = readNumber(hass, s.entity);
    return value === null ? [] : [{ value, capacity: capacityOf(hass, s) }];
  });
  // Capacities only work as weights if every battery that has a level has one.
  const weighted = read.every((r) => r.capacity !== null);
  let sum = 0;
  let weight = 0;
  for (const r of read) {
    const w = weighted ? r.capacity! : 1;
    sum += r.value * w;
    weight += w;
  }
  return weight > 0 ? sum / weight : null;
};
