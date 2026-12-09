import { PRESSURE_TENDENCY } from "~/design/pressure";
import type { TendencyScale } from "~/design/tendency";
import type { HomeAssistant } from "~/ha/hass";

const SCALES: Record<string, TendencyScale> = {
  atmospheric_pressure: PRESSURE_TENDENCY,
};

// The tendency scale for the entity's device class, if there is one.
export const defaultScale = (hass: HomeAssistant, entity: string): TendencyScale | undefined =>
  SCALES[String(hass.states[entity]?.attributes.device_class)];
