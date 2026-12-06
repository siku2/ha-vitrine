import type { HomeAssistant } from "./hass";

const POWER_FACTORS: Record<string, number> = { mW: 0.001, W: 1, kW: 1000, MW: 1_000_000 };

// Power in W, or null if the entity is missing or has no numeric state.
export const readPower = (hass: HomeAssistant, entity: string | undefined): number | null => {
  const st = entity ? hass.states[entity] : undefined;
  const v = st ? parseFloat(st.state) : NaN;
  if (!st || !Number.isFinite(v)) return null;
  return v * (POWER_FACTORS[st.attributes.unit_of_measurement ?? "W"] ?? 1);
};

export const readNumber = (hass: HomeAssistant, entity: string | undefined): number | null => {
  const st = entity ? hass.states[entity] : undefined;
  const v = st ? parseFloat(st.state) : NaN;
  return Number.isFinite(v) ? v : null;
};
