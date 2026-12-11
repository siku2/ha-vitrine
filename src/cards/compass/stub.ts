import type { HomeAssistant } from "~/ha/hass";
import { stubConfig as windStub } from "./wind-stub";
import type { CompassConfig } from "./config";

// Shows the wind in the card picker preview if there is a wind sensor. The sun is always there.
export const stubConfig = (hass: HomeAssistant): Omit<CompassConfig, "type"> => {
  const { direction, speed, gust } = windStub(hass);
  const wind = hass.states[direction] && hass.states[speed];
  return {
    layers: [
      ...(wind ? [{ type: "wind" as const, direction, speed, ...(gust ? { gust } : {}) }] : []),
      { type: "sun" as const },
    ],
  };
};
