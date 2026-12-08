import type { HassEntity, HomeAssistant, ValuePart } from "./hass";

declare const brand: unique symbol;

// HA's formatted parts, already in the order of the user's locale. Only this module builds them.
export type Quantity = readonly ValuePart[] & { readonly [brand]: true };

// Not a real entity, so no entity settings like display precision apply.
const VALUE_ENTITY = "vitrine.value";

// HA formats the number and places the unit, following the user's language and number format.
const parts = (hass: HomeAssistant, stateObj: HassEntity, state?: string): Quantity =>
  hass.formatEntityStateToParts(stateObj, state) as unknown as Quantity;

// A number in a unit that the card picks, rounded to `digits` decimals.
export const formatNumber = (hass: HomeAssistant, value: number, unit: string, digits: number): Quantity =>
  parts(hass, {
    entity_id: VALUE_ENTITY,
    state: value.toFixed(digits),
    attributes: { unit_of_measurement: unit },
    last_changed: "",
    last_updated: "",
    context: { id: "", parent_id: null, user_id: null },
  });

export const formatPower = (hass: HomeAssistant, watts: number): Quantity => {
  const abs = Math.abs(watts);
  return abs >= 1000 ? formatNumber(hass, abs / 1000, "kW", 2) : formatNumber(hass, abs, "W", 0);
};

// `share` is between 0 and 1.
export const formatPercent = (hass: HomeAssistant, share: number): Quantity => formatNumber(hass, share * 100, "%", 0);

// The entity's state, or `value` in the entity's unit and display precision. Null if there is no number to show.
export const formatEntity = (hass: HomeAssistant, entity: string, value?: number): Quantity | null => {
  const st = hass.states[entity];
  const number = value ?? (st ? parseFloat(st.state) : NaN);
  if (!st || !Number.isFinite(number)) return null;
  return parts(hass, st, value === undefined ? undefined : String(value));
};
