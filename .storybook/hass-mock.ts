import type { EnergyPrefs } from "~/ha/energy";
import type { HassEntity, HomeAssistant, ValuePart } from "~/ha/hass";
import type { HaStringKey } from "~/ha/strings";

const devices: EnergyPrefs["device_consumption"] = [
  { stat_rate: "sensor.server", name: "Server" },
  { stat_rate: "sensor.internet", name: "Internet" },
  { stat_rate: "sensor.kitchen", name: "Kitchen" },
  { stat_rate: "sensor.laundry", name: "Laundry" },
  { stat_rate: "sensor.grill", name: "Grill" },
  { stat_rate: "sensor.wallbox", name: "Wallbox" },
  { stat_rate: "sensor.wallbox_grid", name: "Wallbox grid", included_in_stat: "sensor.wallbox" },
  { stat_rate: "sensor.wallbox_solar", name: "Wallbox solar", included_in_stat: "sensor.wallbox" },
];

// The few HA frontend strings that the cards use.
const HA_STRINGS: Record<string, Record<HaStringKey, string>> = {
  en: { "state.default.unknown": "Unknown", "state.default.unavailable": "Unavailable" },
  de: { "state.default.unknown": "Unbekannt", "state.default.unavailable": "Nicht verfügbar" },
};

// A simple stand-in for HA's state formatting. Only English leaves out the space before "%".
const formatParts = (language: string, stateObj: HassEntity): ValuePart[] => {
  const digits = stateObj.state.split(".")[1]?.length ?? 0;
  const format = new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const value: ValuePart = { type: "value", value: format.format(Number(stateObj.state)) };
  const unit = stateObj.attributes.unit_of_measurement;
  if (!unit) return [value];
  const gap: ValuePart[] = unit === "%" && language === "en" ? [] : [{ type: "literal", value: "\u00a0" }];
  return [value, ...gap, { type: "unit", value: unit }];
};

const entity = (id: string, value: number, unit = "W", icon?: string): HassEntity => ({
  entity_id: id,
  state: String(Math.round(value)),
  attributes: { unit_of_measurement: unit, ...(icon ? { icon } : {}) },
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

// Peak power in W and phase offset of the sun curve for each solar array.
export const PRODUCERS = [
  { id: "north", name: "North", peak: 2500, offset: 0.2 },
  { id: "south", name: "South", peak: 4000, offset: 0.4 },
  { id: "west", name: "West", peak: 600, offset: 1.2 },
  { id: "terrace", name: "Terrace", peak: 800, offset: 0.6 },
  { id: "garage", name: "Garage", peak: 1200, offset: 0.3 },
  { id: "shed", name: "Shed", peak: 400, offset: 0.9 },
];

// A simulated house where one "day" lasts one minute. Each tick is one second.
export class Simulation {
  private t = 0;
  private soc = 30;
  private readonly producers: typeof PRODUCERS;

  private readonly prefs: EnergyPrefs;

  constructor(producers = 4) {
    this.producers = PRODUCERS.slice(0, producers);
    this.prefs = {
      energy_sources: [
        ...this.producers.map((p) => ({ type: "solar" as const, stat_rate: `sensor.pv_${p.id}`, name: p.name })),
        { type: "grid", stat_rate: "sensor.grid" },
        { type: "battery", stat_rate: "sensor.battery_discharge", stat_soc: "sensor.battery_soc" },
      ],
      device_consumption: devices,
    };
  }

  tick(language: string): HomeAssistant {
    this.t += 1;
    const t = this.t % 60;
    const on = (a: number, b: number) => t >= a && t < b;
    const sun = (offset: number) => Math.max(0, Math.sin((t / 60) * Math.PI * 2 - offset));
    const solar = this.producers.map((p) => sun(p.offset) * p.peak);
    const production = solar.reduce((a, b) => a + b, 0);

    const devices: Record<string, number> = {
      server: 4,
      internet: 35,
      kitchen: on(5, 12) ? 2200 : 3,
      laundry: on(18, 40) ? 450 + Math.random() * 1500 : 0,
      grill: on(44, 52) ? 1800 : 0,
      wallbox_solar: on(14, 30) ? Math.min(7200, production * 0.8) : 0,
    };
    devices.wallbox_grid = on(14, 30) ? 7200 - devices.wallbox_solar! : 0;
    devices.wallbox = devices.wallbox_grid + devices.wallbox_solar!;

    const house =
      300 + Object.values(devices).reduce((a, b) => a + b, 0) - devices.wallbox + Math.random() * 100;
    const surplus = production - house;
    let battery = 0;
    if (surplus > 0 && this.soc < 100) battery = Math.min(surplus, 3000);
    if (surplus < 0 && this.soc > 0) battery = Math.max(surplus, -3000);
    this.soc = Math.min(100, Math.max(0, this.soc + battery / 2000));

    const states: Record<string, HassEntity> = {};
    const add = (id: string, value: number, unit?: string, icon?: string) => {
      states[id] = entity(id, value, unit, icon);
    };
    this.producers.forEach((p, i) => add(`sensor.pv_${p.id}`, solar[i]!));
    add("sensor.grid", battery - surplus);
    add("sensor.battery", battery);
    add("sensor.battery_discharge", -battery);
    add("sensor.battery_soc", this.soc, "%");
    add("sensor.house", house);
    for (const [k, v] of Object.entries(devices)) {
      add(`sensor.${k}`, v, "W", k.startsWith("wallbox") ? "mdi:ev-station" : undefined);
    }

    return {
      locale: { language },
      formatEntityStateToParts: (stateObj) => formatParts(language, stateObj),
      localize: (key) => (HA_STRINGS[language] ?? HA_STRINGS.en!)[key],
      states,
      callWS: async <T>() => this.prefs as T,
    };
  }
}
