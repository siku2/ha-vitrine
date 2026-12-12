import type { UnitClass } from "~/design/units";
import type { HomeAssistant } from "./hass";

// The state in `unit`. Null without a number, or with a unit outside the class, so it shows as missing.
export const readQuantity = <U extends string>(
  hass: HomeAssistant,
  entity: string | undefined,
  quantity: UnitClass<U>,
  unit: U,
): number | null => {
  const v = readNumber(hass, entity);
  const from = entity ? hass.states[entity]?.attributes.unit_of_measurement : undefined;
  if (v === null || !quantity.has(from)) return null;
  return quantity.converter(from).to(v, unit);
};

export const readNumber = (hass: HomeAssistant, entity: string | undefined): number | null => {
  const st = entity ? hass.states[entity] : undefined;
  const v = st ? parseFloat(st.state) : NaN;
  return Number.isFinite(v) ? v : null;
};

// The name HA's own cards show. A configured name comes first.
export const entityName = (
  hass: HomeAssistant,
  entity: string | undefined,
  name?: string,
): string | undefined => {
  const st = entity ? hass.states[entity] : undefined;
  return st ? hass.formatEntityName(st, name) : name;
};
