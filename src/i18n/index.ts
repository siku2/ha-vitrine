import { de } from "./de";
import { type Strings, en } from "./en";
import { type Lists, lists } from "./list";

const LANGUAGES = { en, de } satisfies Record<string, Strings>;

export type Language = keyof typeof LANGUAGES;

const isLanguage = (tag: string): tag is Language => Object.hasOwn(LANGUAGES, tag);

export type StringKey = keyof Strings;

// HA sets the page language from the user's profile, before cards render with the new `hass`.
// The card picker and the config form don't get `hass`, so this is the one source for all strings.
export const pageLanguage = (): string => document.documentElement.lang || navigator.language;

// A full tag like `pt-BR` wins over its base language.
const resolve = (tag: string): Language => [tag, tag.split("-")[0]!].find(isLanguage) ?? "en";

// The values of all function entries in `V`, intersected, so a key union can't skip any of them.
type Values<V> = (
  V extends (values: infer A, lists: Lists) => string ? (a: A) => void : never
) extends (a: infer I) => void
  ? I
  : never;

// Strings with values are functions of one object, which `localize` passes through.
export type StringArgs<K extends StringKey> = [Strings[K]] extends [string]
  ? []
  : [values: Values<Strings[K]>];

export const localize = <K extends StringKey>(key: K, ...args: StringArgs<K>): string => {
  const language = resolve(pageLanguage());
  const entry: Strings[K] = LANGUAGES[language][key];
  if (typeof entry === "string") return entry;
  return (entry as (values: unknown, l: Lists) => string)(args[0], lists(language));
};
