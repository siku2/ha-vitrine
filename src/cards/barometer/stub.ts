import type { HomeAssistant } from "~/ha/hass";
import type { BarometerConfig } from "./config";

// The card picker preview.
export const stubConfig = (hass: HomeAssistant): Omit<BarometerConfig, "type"> => {
  const sensor = Object.values(hass.states).find(
    (e) =>
      !!e &&
      e.entity_id.startsWith("sensor.") &&
      e.attributes.device_class === "atmospheric_pressure",
  );
  return { entity: sensor?.entity_id ?? "sensor.pressure" };
};
