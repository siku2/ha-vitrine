import type { SparkFill } from "~/components/sparkline";
import { type Step, sortSteps } from "~/design/level";
import { entityName } from "~/ha/entity";
import type { HomeAssistant } from "~/ha/hass";
import type { ReadingConfig, SpotlightConfig } from "./config";
import { defaultSteps } from "./thresholds";

export interface Reading {
  entity: string;
  name?: string;
  icon?: string;
  steps: Step[];
}

export interface Resolved {
  name: string;
  spotlight?: Reading;
  readings: Reading[];
  graph?: { entity: string; hours: number; reference?: string; fill: SparkFill; steps: Step[] };
}

// Device classes for the main sensor, in order of preference.
export const SPOTLIGHT_ORDER = [
  "radon",
  "carbon_dioxide",
  "pm25",
  "volatile_organic_compounds_parts",
  "volatile_organic_compounds",
  "temperature",
];

const READING_ORDER = [
  "temperature",
  "humidity",
  "carbon_dioxide",
  "atmospheric_pressure",
  "pressure",
  "volatile_organic_compounds_parts",
  "volatile_organic_compounds",
  "pm1",
  "pm25",
  "pm10",
  "radon",
];

const DEFAULT_HOURS = 24;

const rank = (order: string[], deviceClass: unknown): number => {
  const i = order.indexOf(String(deviceClass));
  return i < 0 ? Infinity : i;
};

// Keyed by the registry, which HA replaces when it changes.
const deviceCache = new WeakMap<object, Map<string, string[]>>();

// The device's visible sensors, from the registry only. Scanning it on every state change would be wasteful.
const deviceEntities = (hass: HomeAssistant, device: string): string[] => {
  const registry = hass.entities;
  let byDevice = deviceCache.get(registry);
  if (!byDevice) deviceCache.set(registry, (byDevice = new Map()));
  let ids = byDevice.get(device);
  if (!ids) {
    ids = Object.values(registry)
      .filter(
        (e) =>
          !!e &&
          e.device_id === device &&
          !e.hidden &&
          !e.entity_category &&
          e.entity_id.startsWith("sensor."),
      )
      .map((e) => e!.entity_id);
    byDevice.set(device, ids);
  }
  return ids;
};

// Sensors of the device with a device class from `order`, sorted by it.
// The device class comes from the state, which may lack it while the sensor is unavailable.
const deviceSensors = (hass: HomeAssistant, device: string, order: string[]): string[] => {
  const rankOf = (id: string) => rank(order, hass.states[id]?.attributes.device_class);
  return deviceEntities(hass, device)
    .filter((id) => rankOf(id) < Infinity)
    .sort((a, b) => rankOf(a) - rankOf(b));
};

const stepsFor = (hass: HomeAssistant, entity: string, steps: Step[] | undefined): Step[] =>
  sortSteps(steps ?? defaultSteps(hass, entity) ?? []);

export const resolve = (hass: HomeAssistant, c: SpotlightConfig): Resolved => {
  const entity =
    c.entity ?? (c.device ? deviceSensors(hass, c.device, SPOTLIGHT_ORDER)[0] : undefined);
  const spotlight: Reading | undefined = entity
    ? { entity, name: c.name, icon: c.icon, steps: stepsFor(hass, entity, c.thresholds) }
    : undefined;

  const reference = c.graph?.reference;
  const configured: ReadingConfig[] =
    c.entities ??
    (c.device
      ? deviceSensors(hass, c.device, READING_ORDER)
          .filter((id) => id !== entity && id !== reference)
          .map((id) => ({ entity: id }))
      : []);
  const readings = configured.map((r): Reading => ({
    ...r,
    steps: stepsFor(hass, r.entity, r.thresholds),
  }));

  const graph =
    !c.hide_graph && spotlight
      ? {
          entity: spotlight.entity,
          hours: c.graph?.hours_to_show ?? DEFAULT_HOURS,
          reference,
          fill: c.graph?.fill ?? "glow",
          steps: spotlight.steps,
        }
      : undefined;

  // HA names the device from one of its entities.
  const owner = [entity, ...readings.map((r) => r.entity)].find(
    (id) => c.device && id && hass.entities[id]?.device_id === c.device,
  );
  const ownerState = owner ? hass.states[owner] : undefined;
  const deviceName = ownerState ? hass.formatEntityName(ownerState, { type: "device" }) : "";
  const name = c.name ?? (deviceName || entityName(hass, entity) || entity || "");
  return { name, spotlight, readings, graph };
};

// Every entity the card shows, for telling whether a state change concerns it.
export const resolvedEntities = (r: Resolved): string[] => [
  ...(r.spotlight ? [r.spotlight.entity] : []),
  ...r.readings.map((x) => x.entity),
  ...(r.graph ? [r.graph.entity, ...(r.graph.reference ? [r.graph.reference] : [])] : []),
];
