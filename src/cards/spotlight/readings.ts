import type { SparkFill } from "../../components/sparkline";
import { type Step, sortSteps } from "../../design/level";
import type { HomeAssistant } from "../../ha/hass";
import type { SpotlightConfig } from "./config";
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

const SPOTLIGHT_ORDER = [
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

// Visible sensors of the device with a device class from `order`, sorted by it.
const deviceSensors = (hass: HomeAssistant, device: string, order: string[]): string[] =>
  Object.values(hass.entities ?? {})
    .filter(
      (e) =>
        !!e &&
        e.device_id === device &&
        !e.hidden &&
        !e.entity_category &&
        e.entity_id.startsWith("sensor.") &&
        rank(order, hass.states[e.entity_id]?.attributes.device_class) < Infinity,
    )
    .map((e) => e!.entity_id)
    .sort((a, b) => rank(order, hass.states[a]?.attributes.device_class) - rank(order, hass.states[b]?.attributes.device_class));

const stepsFor = (hass: HomeAssistant, entity: string, steps: Step[] | undefined): Step[] =>
  sortSteps(steps ?? defaultSteps(hass, entity) ?? []);

export const resolve = (hass: HomeAssistant, c: SpotlightConfig): Resolved => {
  const entity = c.entity ?? (c.device ? deviceSensors(hass, c.device, SPOTLIGHT_ORDER)[0] : undefined);
  const spotlight: Reading | undefined = entity
    ? { entity, name: c.name, icon: c.icon, steps: stepsFor(hass, entity, c.thresholds) }
    : undefined;

  const reference = c.graph?.reference;
  const configured =
    c.entities ??
    (c.device
      ? deviceSensors(hass, c.device, READING_ORDER).filter((id) => id !== entity && id !== reference)
      : []);
  const readings = configured.map((r): Reading => {
    const conf = typeof r === "string" ? { entity: r } : r;
    return { ...conf, steps: stepsFor(hass, conf.entity, conf.thresholds) };
  });

  const graphEntity = c.graph?.entity ?? entity;
  const graph =
    c.show_graph !== false && graphEntity
      ? {
          entity: graphEntity,
          hours: c.graph?.hours_to_show ?? DEFAULT_HOURS,
          reference,
          fill: c.graph?.fill ?? "glow",
          steps: graphEntity === entity ? spotlight!.steps : stepsFor(hass, graphEntity, undefined),
        }
      : undefined;

  const device = c.device ? hass.devices?.[c.device] : undefined;
  const name =
    c.name ??
    device?.name_by_user ??
    device?.name ??
    (entity ? hass.states[entity]?.attributes.friendly_name : undefined) ??
    entity ??
    "";
  return { name, spotlight, readings, graph };
};

// Every entity the card shows, for telling whether a state change concerns it.
export const resolvedEntities = (r: Resolved): string[] => [
  ...(r.spotlight ? [r.spotlight.entity] : []),
  ...r.readings.map((x) => x.entity),
  ...(r.graph ? [r.graph.entity, ...(r.graph.reference ? [r.graph.reference] : [])] : []),
];
