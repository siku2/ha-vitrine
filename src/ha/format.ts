import type { Scale } from "~/design/scale";
import type { HassEntity, HomeAssistant, ValuePart } from "./hass";

declare const brand: unique symbol;

// HA's formatted parts, already in the order of the user's locale. Only this module builds them.
export type Quantity = readonly ValuePart[] & { readonly [brand]: true };

// Not a real entity, so no entity settings like display precision apply.
const VALUE_ENTITY = "vitrine.value";

// HA formats the number and places the unit, following the user's language and number format.
const parts = (hass: HomeAssistant, stateObj: HassEntity, state?: string): Quantity =>
  hass.formatEntityStateToParts(stateObj, state) as unknown as Quantity;

// Trailing zeros in `state` are kept, so it also sets the precision.
const valueEntity = (state: string, unit: string): HassEntity => ({
  entity_id: VALUE_ENTITY,
  state,
  attributes: { unit_of_measurement: unit },
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

const integerDigits = (n: number): number => (Math.abs(n) < 1 ? 1 : Math.floor(Math.log10(Math.abs(n))) + 1);

// `toFixed` keeps the sign of values that round to zero.
const fixed = (n: number, decimals: number): string => n.toFixed(decimals).replace(/^-(?=[0.]*$)/, "");

export const formatQuantity = (hass: HomeAssistant, value: number, scale: Scale): Quantity => {
  const { units, decimals, digits } = scale;
  const texts = units.map(({ factor }, i) => {
    const v = value / factor;
    if (i === 0) return fixed(v, decimals);
    return fixed(v, Math.max(0, digits - integerDigits(Number(v.toPrecision(digits)))));
  });
  const fits = texts.findIndex((t) => integerDigits(parseFloat(t)) <= digits);
  const i = fits === -1 ? units.length - 1 : fits;
  return parts(hass, valueEntity(texts[i]!, units[i]!.unit));
};

// The entity's state, or `value` in the entity's unit and display precision. Null if there is no number to show.
export const formatEntity = (hass: HomeAssistant, entity: string, value?: number): Quantity | null => {
  const st = hass.states[entity];
  const number = value ?? (st ? parseFloat(st.state) : NaN);
  if (!st || !Number.isFinite(number)) return null;
  return parts(hass, st, value === undefined ? undefined : String(value));
};
