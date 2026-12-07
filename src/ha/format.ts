import type { HomeAssistant, ValuePart } from "./hass";
import { numberLocale, spaceBeforePercent } from "./locale";

const NBSP = String.fromCharCode(0xa0);

const formatters = new Map<string, Intl.NumberFormat>();

export const formatNumber = (hass: HomeAssistant, value: number, options: Intl.NumberFormatOptions = {}): string => {
  const locale = numberLocale(hass);
  const opts = hass.locale.number_format === "none" ? { ...options, useGrouping: false } : options;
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

// A numeric sensor state in parts, so the unit can be styled. Null if the state isn't a number.
export const formatState = (hass: HomeAssistant, entity: string): ValuePart[] | null => {
  const st = hass.states[entity];
  if (!st || !Number.isFinite(parseFloat(st.state))) return null;
  return hass.formatEntityStateToParts(st);
};

export const formatPercent = (hass: HomeAssistant, value: number): string =>
  `${formatNumber(hass, Math.round(value))}${spaceBeforePercent(hass) ? NBSP : ""}%`;
