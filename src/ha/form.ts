import { LitElement, html, nothing } from "lit";
import { type StringKey, localize } from "../design/i18n";
import type { HomeAssistant } from "./hass";

// The subset of HA's `ha-form` schema that the editors use.
export interface Field {
  name: string;
  selector?: Record<string, unknown>;
  type?: "expandable";
  flatten?: boolean;
  title?: string;
  schema?: Field[];
}

export type EditorKey = Extract<StringKey, `editor.${string}`>;

// Labels and helpers are keyed by the field object, because fields in different sections can share a name.
const LABELS = new WeakMap<Field, EditorKey>();
const HELPERS = new WeakMap<Field, EditorKey>();

export const field = (name: string, selector: Record<string, unknown>, label: EditorKey, helper?: EditorKey): Field => {
  const f = { name, selector };
  LABELS.set(f, label);
  if (helper) HELPERS.set(f, helper);
  return f;
};

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === "object" && value !== null && !Array.isArray(value) && Object.keys(value).length === 0);

// Cleared fields come back as empty values. They are removed so the defaults apply again.
export const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(prune);
  if (typeof value !== "object" || value === null) return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    const pruned = prune(v);
    if (!isEmpty(pruned)) out[k] = pruned;
  }
  return out;
};

// A card editor made of one `ha-form`.
export abstract class FormEditor<C extends object> extends LitElement {
  static properties = { hass: { attribute: false }, config: { state: true } };

  declare hass?: HomeAssistant;
  declare protected config?: C;
  private schemaFor?: { language: string; schema: Field[] };

  protected abstract parse(config: unknown): C;
  protected abstract buildSchema(hass: HomeAssistant): Field[];

  // The config as the form shows it.
  protected formData(config: C): object {
    return config;
  }

  // Removes incomplete entries from the pruned form output.
  protected clean(config: C): C {
    return config;
  }

  // An invalid config makes HA switch to the YAML editor.
  setConfig(config: unknown): void {
    this.config = this.parse(config);
  }

  private schema(hass: HomeAssistant): Field[] {
    if (this.schemaFor?.language !== hass.language) this.schemaFor = { language: hass.language, schema: this.buildSchema(hass) };
    return this.schemaFor.schema;
  }

  protected render() {
    const hass = this.hass;
    if (!hass || !this.config) return nothing;
    return html`
      <ha-form
        .hass=${hass}
        .data=${this.formData(this.config)}
        .schema=${this.schema(hass)}
        .computeLabel=${(f: Field) => {
          const key = LABELS.get(f);
          return key ? localize(hass, key) : undefined;
        }}
        .computeHelper=${(f: Field) => {
          const key = HELPERS.get(f);
          return key ? localize(hass, key) : undefined;
        }}
        @value-changed=${this.changed}
      ></ha-form>
    `;
  }

  private changed(ev: CustomEvent<{ value: C }>): void {
    ev.stopPropagation();
    const config = prune(this.clean(prune(ev.detail.value) as C)) as C;
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
