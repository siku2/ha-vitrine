import type { HassEntity, HomeAssistant, ValuePart } from "./hass";

// A formatted value in display order.
export type Quantity = ValuePart[];

// Not a real entity, so no entity settings like display precision apply.
const VALUE_ENTITY = "vitrine.value";

// HA formats the number and places the unit, following the user's language and number format.
// Trailing zeros in `value` are kept, so it also sets the precision.
const format = (hass: HomeAssistant, value: string, unit: string): Quantity => {
  const stateObj: HassEntity = {
    entity_id: VALUE_ENTITY,
    state: value,
    attributes: { unit_of_measurement: unit },
    last_changed: "",
    last_updated: "",
    context: { id: "", parent_id: null, user_id: null },
  };
  return hass.formatEntityStateToParts(stateObj);
};

export const formatPower = (hass: HomeAssistant, watts: number): Quantity => {
  const abs = Math.abs(watts);
  return abs >= 1000 ? format(hass, (abs / 1000).toFixed(2), "kW") : format(hass, String(Math.round(abs)), "W");
};

export const formatPercent = (hass: HomeAssistant, value: number): Quantity =>
  format(hass, String(Math.round(value)), "%");
