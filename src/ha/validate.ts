import { type StringArgs, type StringKey, localize } from "~/design/i18n";

export type Mapping = Record<string, unknown>;

export const isMapping = (value: unknown): value is Mapping =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Config errors are thrown. HA then shows the error instead of the card.
type ConfigKey = Extract<StringKey, `config.${string}`>;

export const expect = <K extends ConfigKey>(ok: boolean, message: K, ...args: StringArgs<K>): void => {
  if (!ok) throw new Error(localize(message, ...args));
};

// Missing values pass. The card or HA fills in a default.
export const expectType = (value: unknown, type: "string" | "number" | "boolean", option: string): void =>
  expect(value === undefined || typeof value === type, `config.${type}`, { option });

export const expectOneOf = (value: unknown, options: readonly string[], option: string): void =>
  expect(value === undefined || options.includes(value as string), "config.one_of", { option, options });

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (isMapping(value) && Object.keys(value).length === 0);

// The config form keeps cleared fields as empty values. Removing them lets the defaults apply.
export const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(prune).filter((v) => !isEmpty(v));
  if (!isMapping(value)) return value;
  const out: Mapping = {};
  for (const [k, v] of Object.entries(value)) {
    const pruned = prune(v);
    if (!isEmpty(pruned)) out[k] = pruned;
  }
  return out;
};
