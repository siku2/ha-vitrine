import { de } from "./de";
import { type Strings, en } from "./en";

const LANGUAGES: Record<string, Strings> = { en, de };

export type StringKey = keyof Strings;

// HA sets the page language from the user's profile, before cards render with the new `hass`.
// The card picker and the config form don't get `hass`, so this is the one source for all strings.
const pageLanguage = (): string => document.documentElement.lang || navigator.language;

export const localize = (key: StringKey): string => (LANGUAGES[pageLanguage().split("-")[0] ?? "en"] ?? en)[key];
