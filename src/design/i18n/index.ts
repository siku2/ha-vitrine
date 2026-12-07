import type { HomeAssistant } from "../../ha/hass";
import { language } from "../../ha/locale";
import { de } from "./de";
import { type Strings, en } from "./en";

const LANGUAGES: Record<string, Strings> = { en, de };

export type StringKey = keyof Strings;

// `lang` is a BCP 47 tag like `de-CH`. Unknown languages fall back to English.
export const translate = (lang: string, key: StringKey): string => (LANGUAGES[lang.split("-")[0] ?? "en"] ?? en)[key];

export const localize = (hass: HomeAssistant, key: StringKey): string => translate(language(hass), key);
