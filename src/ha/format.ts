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

// One unit of a scale, as a multiple of the scale's first unit.
export interface Unit {
  readonly unit: string;
  readonly factor: number;
}

export const POWER: readonly Unit[] = [
  { unit: "W", factor: 1 },
  { unit: "kW", factor: 1_000 },
  { unit: "MW", factor: 1_000_000 },
];

const integerDigits = (n: number): number => (Math.abs(n) < 1 ? 1 : Math.floor(Math.log10(Math.abs(n))) + 1);

// `value` is in the first unit, and `units` go from small to large. The smallest unit that fits `value` into
// `digits` significant digits wins. Values are never shown finer than the first unit.
export const formatNumber = (
  hass: HomeAssistant,
  value: number,
  units: string | readonly Unit[],
  digits: number,
): Quantity => {
  const scale = typeof units === "string" ? [{ unit: units, factor: 1 }] : units;
  const rounded = scale.map(({ factor }) => Number((value / factor).toPrecision(digits)));
  const fits = rounded.findIndex((r) => integerDigits(r) <= digits);
  const i = fits === -1 ? scale.length - 1 : fits;
  const finest = Math.max(0, Math.floor(Math.log10(scale[i]!.factor / scale[0]!.factor)));
  const decimals = Math.min(finest, Math.max(0, digits - integerDigits(rounded[i]!)));
  return parts(hass, valueEntity((value / scale[i]!.factor).toFixed(decimals), scale[i]!.unit));
};

// The entity's state, or `value` in the entity's unit and display precision. Null if there is no number to show.
export const formatEntity = (hass: HomeAssistant, entity: string, value?: number): Quantity | null => {
  const st = hass.states[entity];
  const number = value ?? (st ? parseFloat(st.state) : NaN);
  if (!st || !Number.isFinite(number)) return null;
  return parts(hass, st, value === undefined ? undefined : String(value));
};
