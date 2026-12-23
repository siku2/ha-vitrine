import { type StringKey, localize } from "~/i18n";
import { type ValueError, valueErrors } from "~/schema";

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

// Where each field's value is in the config.
const pathsOf = (schema: Field[], parent = ""): [Field, string][] =>
  schema.flatMap((f): [Field, string][] => {
    const path = parent && f.name ? `${parent}.${f.name}` : parent || f.name;
    return f.schema ? pathsOf(f.schema, f.flatten ? parent : path) : [[f, path]];
  });

// HA closes the visual editor when `assertConfig` throws. It only throws for configs that the form
// can't show. Other errors replace the helper of their field, and the preview shows them too.
export const configForm = (schema: Field[], parse: (config: unknown) => unknown): ConfigForm => {
  const paths = new Map(pathsOf(schema));
  let errors: ValueError[] = [];
  const errorText = (f: Field): string | undefined => {
    const path = paths.get(f);
    if (path === undefined) return undefined;
    const own = errors.find((e) => e.option === path);
    if (own) return own.describe(formText.computeLabel(f) ?? path);
    // Lists are one field.
    return errors.find((e) => e.option.startsWith(`${path}[`))?.message;
  };
  return {
    schema,
    // HA calls this before it renders the form with a changed config.
    assertConfig: (config) => {
      errors = valueErrors(parse, config);
    },
    computeLabel: formText.computeLabel,
    computeHelper: (f) => errorText(f) ?? formText.computeHelper(f),
  };
};
