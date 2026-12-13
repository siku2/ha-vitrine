import { type CssColor, isThemeColor, themeColor } from "~/design/color";
import { type Period, isPeriod } from "~/design/period";
import { type StringArgs, type StringKey, localize } from "~/i18n";

type Mapping = Record<string, unknown>;

const isMapping = (value: unknown): value is Mapping =>
  typeof value === "object" && value !== null && !Array.isArray(value) && !(value instanceof Set);

type ConfigKey = Extract<StringKey, `config.${string}`>;

// Config errors are thrown. HA then shows the error instead of the card.
const fail = <K extends ConfigKey>(message: K, ...args: StringArgs<K>): never => {
  throw new Error(localize(message, ...args));
};

// For rules that span several options.
export const expect = <K extends ConfigKey>(
  ok: boolean,
  message: K,
  ...args: StringArgs<K>
): void => {
  if (!ok) fail(message, ...args);
};

// Checks a value and returns it typed. `option` is the value's path in the config, for error messages.
export interface Schema<T> {
  readonly check: (value: unknown, option: string) => T;
  readonly optional?: true;
}

export type Infer<S> = S extends Schema<infer T> ? T : never;

const primitive = <T>(type: "string" | "number" | "boolean"): Schema<T> => ({
  check: (value, option) =>
    typeof value === type ? (value as T) : fail(`config.${type}`, { option }),
});

export const string = (): Schema<string> => primitive("string");

// A number, optionally within `min` and `max` and without decimals.
export const number = ({
  min,
  max,
  integer = false,
}: { min?: number; max?: number; integer?: boolean } = {}): Schema<number> => ({
  check: (value, option) => {
    const n = primitive<number>("number").check(value, option);
    if (integer && !Number.isInteger(n)) fail("config.integer", { option });
    if (min !== undefined && n < min) fail("config.min", { option, min });
    if (max !== undefined && n > max) fail("config.max", { option, max });
    return n;
  },
});

export const boolean = (): Schema<boolean> => primitive("boolean");

// A theme color name from HA's color picker, or any CSS color like in HA's own cards.
export const color = (): Schema<CssColor> => ({
  check: (value, option) => {
    const text = string().check(value, option);
    return isThemeColor(text) ? themeColor(text) : (text as CssColor);
  },
});

export const oneOf = <const O extends readonly (string | number)[]>(
  options: O,
): Schema<O[number]> => ({
  check: (value, option) => {
    // HA's select fields return numbers as text.
    const match = options.find(
      (o) => o === value || (typeof o === "number" && String(o) === value),
    );
    return match ?? fail("config.one_of", { option, options: options.map(String) });
  },
});

// A time span like "6h" or "7d".
export const period = (): Schema<Period> => ({
  check: (value, option) => (isPeriod(value) ? value : fail("config.period", { option })),
});

export const optional = <T>(schema: Schema<T>): Schema<T | undefined> & { optional: true } => ({
  check: (value, option) => (value === undefined ? undefined : schema.check(value, option)),
  optional: true,
});

// The config form adds a row before its required field is set. Rows without `pending` are skipped until then.
export const list = <T>(item: Schema<T>, { pending }: { pending?: string } = {}): Schema<T[]> => ({
  check: (value, option) => {
    if (!Array.isArray(value)) return fail("config.list", { option });
    return value.flatMap((x, i) =>
      pending && isMapping(x) && x[pending] === undefined ? [] : [item.check(x, `${option}[${i}]`)],
    );
  },
});

// A list where each item appears once. The order doesn't matter.
export const set = <T>(item: Schema<T>): Schema<ReadonlySet<T>> => ({
  check: (value, option) => {
    const items = list(item).check(value, option);
    const unique = new Set(items);
    return unique.size === items.length ? unique : fail("config.unique", { option });
  },
});

export type Shape = Record<string, Schema<unknown>>;

type OptionalKeys<S extends Shape> = {
  [K in keyof S]: S[K] extends { optional: true } ? K : never;
}[keyof S];

type InferShape<S extends Shape> = {
  [K in Exclude<keyof S, OptionalKeys<S>>]: Infer<S[K]>;
} & { [K in OptionalKeys<S>]?: Infer<S[K]> } extends infer T
  ? { [K in keyof T]: T[K] }
  : never;

const child = (option: string, key: string): string => (option ? `${option}.${key}` : key);

// Keys outside `shape` are an error. A typo in an option name would otherwise do nothing.
export const mapping = <S extends Shape>(shape: S): Schema<InferShape<S>> => ({
  check: (value, option) => {
    if (!isMapping(value)) return fail("config.mapping", { option });
    const unknown = Object.keys(value).find((k) => !Object.hasOwn(shape, k));
    if (unknown !== undefined) fail("config.unknown", { option: child(option, unknown) });
    const out: Mapping = {};
    for (const [key, schema] of Object.entries(shape)) {
      if (value[key] === undefined && !schema.optional)
        fail("config.required", { option: child(option, key) });
      const checked = schema.check(value[key], child(option, key));
      if (!isEmpty(checked)) out[key] = checked;
    }
    return out as InferShape<S>;
  },
});

type Variant<S extends Record<string, Shape>> = {
  [K in keyof S]: { type: K } & InferShape<S[K]> extends infer T ? { [P in keyof T]: T[P] } : never;
}[keyof S];

// A mapping whose `type` picks the options it takes, like the items of a list of different kinds.
export const variant = <S extends Record<string, Shape>>(shapes: S): Schema<Variant<S>> => ({
  check: (value, option) => {
    if (!isMapping(value)) return fail("config.mapping", { option });
    const type = oneOf(Object.keys(shapes)).check(value.type, child(option, "type"));
    const { type: _, ...rest } = value;
    return { type, ...mapping(shapes[type]!).check(rest, option) } as unknown as Variant<S>;
  },
});

// A mapping with optional entries for exactly these keys.
export const record = <const K extends readonly string[], T>(
  keys: K,
  value: Schema<T>,
): Schema<Partial<Record<K[number], T>>> =>
  mapping(Object.fromEntries(keys.map((k) => [k, optional(value)]))) as Schema<
    Partial<Record<K[number], T>>
  >;

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (value instanceof Set && value.size === 0) ||
  (isMapping(value) && Object.keys(value).length === 0);

// The config form keeps cleared fields as empty values. Removing them lets the defaults apply.
const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(prune).filter((v) => !isEmpty(v));
  if (!isMapping(value)) return value;
  const out: Mapping = {};
  for (const [k, v] of Object.entries(value)) {
    const pruned = prune(v);
    if (!isEmpty(pruned)) out[k] = pruned;
  }
  return out;
};

// The options HA adds to every card, from `LovelaceCardConfig` in HA's frontend.
const HA_KEYS = new Set([
  "index",
  "view_index",
  "view_layout",
  "layout_options",
  "grid_options",
  "visibility",
  "disabled",
]);

// A card's `setConfig` parser. The options HA adds to every card are dropped.
export const cardConfig = <S extends Shape>(shape: S) => {
  const schema = mapping({ type: string(), ...shape });
  return (config: unknown): Infer<typeof schema> => {
    if (!isMapping(config)) return fail("config.invalid");
    const own = Object.fromEntries(Object.entries(config).filter(([k]) => !HA_KEYS.has(k)));
    return schema.check(prune(own), "");
  };
};
