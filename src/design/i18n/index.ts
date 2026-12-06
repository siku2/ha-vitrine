import type { HomeAssistant } from "../../ha/hass";
import { language } from "../../ha/locale";
import { de } from "./de";
import { type Strings, en } from "./en";

const LANGUAGES: Record<string, Strings> = { en, de };

export type StringKey = keyof Strings;

export const localize = (hass: HomeAssistant, key: StringKey): string => {
  const lang = language(hass).split("-")[0] ?? "en";
  return (LANGUAGES[lang] ?? en)[key];
};
