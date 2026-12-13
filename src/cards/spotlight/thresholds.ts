import type { Step } from "~/design/level";
import type { HomeAssistant } from "~/ha/hass";

interface Default {
  unit: string;
  steps: Step[];
}

// Radon follows the WHO and EU reference levels. The others follow Airthings.
const DEFAULTS: Record<string, Default> = {
  radon: {
    unit: "Bq/m³",
    steps: [
      { from: 0, level: "good" },
      { from: 100, level: "fair" },
      { from: 300, level: "poor" },
    ],
  },
  carbon_dioxide: {
    unit: "ppm",
    steps: [
      { from: 0, level: "good" },
      { from: 800, level: "fair" },
      { from: 1000, level: "poor" },
    ],
  },
  volatile_organic_compounds_parts: {
    unit: "ppb",
    steps: [
      { from: 0, level: "good" },
      { from: 250, level: "fair" },
      { from: 2000, level: "poor" },
    ],
  },
  pm25: {
    unit: "μg/m³",
    steps: [
      { from: 0, level: "good" },
      { from: 10, level: "fair" },
      { from: 25, level: "poor" },
    ],
  },
  humidity: {
    unit: "%",
    steps: [
      { from: 0, level: "poor" },
      { from: 25, level: "fair" },
      { from: 30, level: "good" },
      { from: 60, level: "fair" },
      { from: 70, level: "poor" },
    ],
  },
};

// The default steps for the entity's device class, if it uses the unit they are meant for.
export const defaultSteps = (hass: HomeAssistant, entity: string): Step[] | undefined => {
  const attrs = hass.states[entity]?.attributes;
  const d = DEFAULTS[String(attrs?.device_class)];
  return d && attrs?.unit_of_measurement === d.unit ? d.steps : undefined;
};
