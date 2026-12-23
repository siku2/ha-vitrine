import { sourceFor } from "~/components/camera/protect-source";
import type { HomeAssistant } from "~/ha/hass";
import type { CameraConfig } from "./config";

// The card picker preview. Prefers a camera with recordings.
export const stubConfig = (hass: HomeAssistant): Omit<CameraConfig, "type"> => {
  const cameras = Object.keys(hass.states).filter((id) => id.startsWith("camera."));
  const camera = cameras.find((id) => sourceFor(hass, id)) ?? cameras[0];
  return { entity: camera ?? "camera.front_door" };
};
