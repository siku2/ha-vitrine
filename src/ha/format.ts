import type { ScaledUnitClass } from "~/design/units";
import type { HassEntityState, HomeAssistant, ValuePart } from "./hass";

declare const brand: unique symbol;

// HA's formatted parts, already in the order of the user's locale. Only this module builds them.
export type Quantity = readonly ValuePart[] & { readonly [brand]: true };

// Not a real entity, so no entity settings like display precision apply.
const VALUE_ENTITY = "vitrine.value";

// HA formats the number and places the unit, following the user's language and number format.
const parts = (hass: HomeAssistant, stateObj: HassEntityState, state?: string): Quantity =>
  hass.formatEntityStateToParts(stateObj, state) as unknown as Quantity;

// HA keeps trailing zeros in `state`, so `state` also sets the precision.
const valueEntity = (state: string, unit: string): HassEntityState => ({
  entity_id: VALUE_ENTITY,
  state,
  attributes: { unit_of_measurement: unit },
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

const integerDigits = (n: number): number =>
  Math.abs(n) < 1 ? 1 : Math.floor(Math.log10(Math.abs(n))) + 1;

// `toFixed` turns small negative values into "-0".
const fixed = (n: number, decimals: number): string => {
  const text = n.toFixed(decimals);
  return Number(text) === 0 ? (0).toFixed(decimals) : text;
};

// `value` in `unit` with `decimals` decimals, formatted like an entity state.
export const formatValue = (
  hass: HomeAssistant,
  value: number,
  unit: string,
  decimals: number,
): Quantity => parts(hass, valueEntity(fixed(value, decimals), unit));

// `value` is in the first unit of the class's scale. It is shown in the unit that fits its size.
export const formatQuantity = <U extends string>(
  hass: HomeAssistant,
  value: number,
  quantity: ScaledUnitClass<U>,
): Quantity => {
  const { units, decimals, digits } = quantity.scale;
  const from = quantity.converter(units[0]);
  const texts = units.map((unit, i) => {
    const v = from.to(value, unit);
    if (i === 0) return fixed(v, decimals);
    return fixed(v, Math.max(0, digits - integerDigits(Number(v.toPrecision(digits)))));
  });
  const fits = texts.findIndex((t) => integerDigits(parseFloat(t)) <= digits);
  const i = fits === -1 ? units.length - 1 : fits;
  return parts(hass, valueEntity(texts[i]!, units[i]!));
};

// The entity's state, or `value` with the entity's unit and display precision. Null without a number.
export const formatEntity = (
  hass: HomeAssistant,
  entity: string,
  value?: number,
): Quantity | null => {
  const st = hass.states[entity];
  const number = value ?? (st ? parseFloat(st.state) : NaN);
  if (!st || !Number.isFinite(number)) return null;
  return parts(hass, st, value === undefined ? undefined : String(value));
};
