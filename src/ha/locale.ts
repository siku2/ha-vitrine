import type { HomeAssistant } from "./hass";

export const language = (hass: HomeAssistant): string => hass.locale?.language ?? hass.language;

// Same mapping as the HA frontend, so numbers follow the user's number format setting.
export const numberLocale = (hass: HomeAssistant): string | string[] | undefined => {
  switch (hass.locale?.number_format) {
    case "comma_decimal":
      return ["en-US", "en"];
    case "decimal_comma":
      return ["de", "es", "it"];
    case "space_comma":
      return ["fr", "sv", "cs"];
    case "quote_decimal":
      return ["de-CH"];
    case "system":
      return undefined;
    default:
      return language(hass);
  }
};

// Languages that put a space before the percent sign, as in the HA frontend.
const SPACE_BEFORE_PERCENT = new Set(["cs", "de", "fi", "fr", "sk", "sv"]);

export const spaceBeforePercent = (hass: HomeAssistant): boolean => SPACE_BEFORE_PERCENT.has(language(hass));
