import { type StringKey, localize } from "~/i18n";

// The subset of HA's `ha-form` schema that the config forms use.
export interface Field {
  name: string;
  selector?: Record<string, unknown>;
  type?: "expandable";
  flatten?: boolean;
  title?: string;
  schema?: Field[];
  context?: Record<string, string>;
}

// What a card's static `getConfigForm` returns. HA renders the editor from it.
export interface ConfigForm {
  schema: Field[];
  assertConfig: (config: unknown) => void;
  computeLabel: (field: Field) => string | undefined;
  computeHelper: (field: Field) => string | undefined;
}

export type EditorKey = Extract<StringKey, `editor.${string}`>;

// Labels and helpers are keyed by the field object, because fields in different sections can share a name.
const LABELS = new WeakMap<Field, EditorKey>();
const HELPERS = new WeakMap<Field, EditorKey>();

export const field = (
  name: string,
  selector: Record<string, unknown>,
  label: EditorKey,
  helper?: EditorKey,
): Field => {
  const f = { name, selector };
  LABELS.set(f, label);
  if (helper) HELPERS.set(f, helper);
  return f;
};

const text = (keys: WeakMap<Field, EditorKey>, f: Field): string | undefined => {
  const key = keys.get(f);
  return key && localize(key);
};

// For `ha-form`. Fields without a label get HA's own translation for generic names like `entity`.
export const formText = {
  computeLabel: (f: Field) => text(LABELS, f),
  computeHelper: (f: Field) => text(HELPERS, f),
};

export const configForm = (schema: Field[], parse: (config: unknown) => unknown): ConfigForm => ({
  schema,
  assertConfig: parse,
  ...formText,
});
