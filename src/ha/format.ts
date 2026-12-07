import type { HomeAssistant, ValuePart } from "./hass";
import { numberLocale, spaceBeforePercent } from "./locale";

const NBSP = String.fromCharCode(0xa0);

const formatters = new Map<string, Intl.NumberFormat>();

export const formatNumber = (hass: HomeAssistant, value: number, options: Intl.NumberFormatOptions = {}): string => {
  const locale = numberLocale(hass);
  const opts = hass.locale?.number_format === "none" ? { ...options, useGrouping: false } : options;
  const key = JSON.stringify([locale, opts]);
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, opts);
    formatters.set(key, formatter);
  }
  return formatter.format(value);
};

export const formatPower = (hass: HomeAssistant, watts: number): string => {
  const abs = Math.abs(watts);
  if (abs >= 1000) {
    return `${formatNumber(hass, abs / 1000, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${NBSP}kW`;
  }
  return `${formatNumber(hass, Math.round(abs))}${NBSP}W`;
};

const decimals = (state: string): number => state.split(".")[1]?.length ?? 0;

// A numeric sensor state in parts, so the unit can be styled. Null if the state isn't a number.
// Uses HA's own formatter where available, which also applies HA's precision and unit rules.
export const formatState = (hass: HomeAssistant, entity: string): ValuePart[] | null => {
  const st = hass.states[entity];
  const v = st ? parseFloat(st.state) : NaN;
  if (!st || !Number.isFinite(v)) return null;
  if (hass.formatEntityStateToParts) return hass.formatEntityStateToParts(st);
  const precision = hass.entities?.[entity]?.display_precision ?? decimals(st.state);
  const unit = st.attributes.unit_of_measurement ?? "";
  const value = formatNumber(hass, v, { minimumFractionDigits: precision, maximumFractionDigits: precision });
  if (!unit) return [{ type: "value", value }];
  const space = unit === "%" ? spaceBeforePercent(hass) : unit !== "°";
  return [
    { type: "value", value },
    ...(space ? [{ type: "literal" as const, value: NBSP }] : []),
    { type: "unit", value: unit },
  ];
};

export const formatPercent = (hass: HomeAssistant, value: number): string =>
  `${formatNumber(hass, Math.round(value))}${spaceBeforePercent(hass) ? NBSP : ""}%`;
