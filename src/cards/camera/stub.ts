import type { HomeAssistant } from "~/ha/hass";
import type { CameraConfig } from "./config";

// The card picker preview.
export const stubConfig = (hass: HomeAssistant): Omit<CameraConfig, "type"> => {
  const camera = Object.keys(hass.states).find((id) => id.startsWith("camera."));
  return { entities: [camera ?? "camera.front_door"] };
};
