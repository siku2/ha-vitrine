import type { Step } from "../../design/level";
import type { HomeAssistant } from "../../ha/hass";

interface Default {
  unit: string;
  steps: Step[];
}

// Radon follows the WHO reference level and the Swiss limit. The others follow Airthings.
const DEFAULTS: Record<string, Default> = {
  radon: {
    unit: "Bq/m³",
    steps: [
      { value: 0, level: "ok" },
      { value: 100, level: "warn" },
      { value: 300, level: "bad" },
    ],
  },
  carbon_dioxide: {
    unit: "ppm",
    steps: [
      { value: 0, level: "ok" },
      { value: 800, level: "warn" },
      { value: 1000, level: "bad" },
    ],
  },
  volatile_organic_compounds_parts: {
    unit: "ppb",
    steps: [
      { value: 0, level: "ok" },
      { value: 250, level: "warn" },
      { value: 2000, level: "bad" },
    ],
  },
  pm25: {
    unit: "µg/m³",
    steps: [
      { value: 0, level: "ok" },
      { value: 10, level: "warn" },
      { value: 25, level: "bad" },
    ],
  },
  humidity: {
    unit: "%",
    steps: [
      { value: 0, level: "bad" },
      { value: 25, level: "warn" },
      { value: 30, level: "ok" },
      { value: 60, level: "warn" },
      { value: 70, level: "bad" },
    ],
  },
};

// The default steps for the entity's device class, if it uses the unit they are meant for.
export const defaultSteps = (hass: HomeAssistant, entity: string): Step[] | undefined => {
  const attrs = hass.states[entity]?.attributes;
  const d = DEFAULTS[String(attrs?.device_class)];
  return d && attrs?.unit_of_measurement === d.unit ? d.steps : undefined;
};
