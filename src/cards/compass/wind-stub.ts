import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import type { WindLayerConfig } from "./config";

const byClass = (hass: HomeAssistant, deviceClass: string): HassEntityState[] =>
  Object.values(hass.states).filter(
    (e): e is HassEntityState =>
      !!e && e.entity_id.startsWith("sensor.") && e.attributes.device_class === deviceClass,
  );

// "Gust" in English and German entity IDs and names.
const GUST = /gust|böe|boe/i;

// The wind sensors for a new wind layer. Prefers speed and gust sensors from the device of the direction sensor.
export const windStub = (
  hass: HomeAssistant,
): Pick<WindLayerConfig, "direction" | "speed" | "gust"> => {
  const direction = byClass(hass, "wind_direction")[0];
  const device = direction && hass.entities[direction.entity_id]?.device_id;
  const speeds = byClass(hass, "wind_speed");
  const nearby = speeds.filter((e) => device && hass.entities[e.entity_id]?.device_id === device);
  const pool = nearby.length > 0 ? nearby : speeds;
  const gust = pool.find((e) => GUST.test(`${e.entity_id} ${e.attributes.friendly_name ?? ""}`));
  const speed = pool.find((e) => e !== gust);
  return {
    direction: direction?.entity_id ?? "sensor.wind_direction",
    speed: speed?.entity_id ?? "sensor.wind_speed",
    ...(gust ? { gust: gust.entity_id } : {}),
  };
};
