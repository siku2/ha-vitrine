import type { HomeAssistant } from "../../ha/hass";
import type { SpotlightConfig } from "./config";

const PREFERRED = ["radon", "carbon_dioxide", "pm25", "volatile_organic_compounds_parts", "temperature"];

// The card picker preview. Prefers a device with an air quality sensor.
export const stubConfig = (hass: HomeAssistant): Omit<SpotlightConfig, "type"> => {
  const sensors = Object.values(hass.states).filter((e) => !!e && e.entity_id.startsWith("sensor."));
  for (const deviceClass of PREFERRED) {
    const match = sensors.find((e) => e!.attributes.device_class === deviceClass);
    if (!match) continue;
    const device = hass.entities?.[match.entity_id]?.device_id;
    return device ? { device } : { entity: match.entity_id };
  }
  const any = sensors.find((e) => e!.attributes.state_class === "measurement");
  return { entity: any?.entity_id ?? "sensor.temperature" };
};
