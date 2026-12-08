import type { HassEntity, HomeAssistant, ValuePart } from "~/ha/hass";
import type { HaStringKey } from "~/ha/strings";

// The few HA frontend strings that the cards use.
const HA_STRINGS: Record<string, Record<HaStringKey, string>> = {
  en: { "state.default.unknown": "Unknown", "state.default.unavailable": "Unavailable" },
  de: { "state.default.unknown": "Unbekannt", "state.default.unavailable": "Nicht verfügbar" },
};

// A simple stand-in for HA's state formatting. Only English leaves out the space before "%".
const formatParts = (language: string, stateObj: HassEntity): ValuePart[] => {
  const digits = stateObj.state.split(".")[1]?.length ?? 0;
  const format = new Intl.NumberFormat(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const value: ValuePart = { type: "value", value: format.format(Number(stateObj.state)) };
  const unit = stateObj.attributes.unit_of_measurement;
  if (!unit) return [value];
  const gap: ValuePart[] = unit === "%" && language === "en" ? [] : [{ type: "literal", value: "\u00a0" }];
  return [value, ...gap, { type: "unit", value: unit }];
};

// The parts of `hass` that all mocks share.
export const haFrontend = (
  language: string,
): Pick<HomeAssistant, "locale" | "config" | "localize" | "formatEntityStateToParts"> => ({
  locale: { language, time_zone: "local", time_format: "language" },
  config: { time_zone: "Pacific/Auckland" },
  formatEntityStateToParts: (stateObj, state) => formatParts(language, state === undefined ? stateObj : { ...stateObj, state }),
  localize: (key) => (HA_STRINGS[language] ?? HA_STRINGS.en!)[key],
});
