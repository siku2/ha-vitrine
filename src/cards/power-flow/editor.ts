import { LitElement, html, nothing } from "lit";
import { type StringKey, localize } from "../../design/i18n";
import type { HomeAssistant } from "../../ha/hass";
import { type PowerFlowConfig, parseConfig } from "./config";

// The subset of HA's `ha-form` schema that the editor uses.
interface Field {
  name: string;
  selector?: Record<string, unknown>;
  type?: "expandable";
  flatten?: boolean;
  title?: string;
  schema?: Field[];
}

const POWER = { entity: { filter: { domain: "sensor", device_class: "power" } } };
const COLOR = { ui_color: {} };

type EditorKey = Extract<StringKey, `editor.${string}`>;

// Labels and helpers are keyed by the field object, because the color fields reuse names like `grid`.
const LABELS = new WeakMap<Field, EditorKey>();
const HELPERS = new WeakMap<Field, EditorKey>();

const field = (name: string, selector: Record<string, unknown>, label: EditorKey, helper?: EditorKey): Field => {
  const f = { name, selector };
  LABELS.set(f, label);
  if (helper) HELPERS.set(f, helper);
  return f;
};

const schema = (hass: HomeAssistant): Field[] => {
  const t = (key: EditorKey) => localize(hass, key);
  return [
    field(
      "producers",
      {
        object: {
          multiple: true,
          reorder: true,
          label_field: "name",
          description_field: "entity",
          fields: {
            entity: { label: t("editor.entity"), required: true, selector: POWER },
            name: { label: t("editor.name"), selector: { text: {} } },
            icon: { label: t("editor.icon"), selector: { icon: {} } },
            color: { label: t("editor.color"), selector: COLOR },
          },
        },
      },
      "editor.producers",
      "editor.producers_helper",
    ),
    field("grid", POWER, "editor.grid", "editor.grid_helper"),
    field("battery", POWER, "editor.battery", "editor.battery_helper"),
    field(
      "battery_soc",
      { entity: { filter: { domain: "sensor", device_class: "battery" } } },
      "editor.battery_soc",
      "editor.battery_soc_helper",
    ),
    field("house", POWER, "editor.house", "editor.house_helper"),
    field("autarky", { entity: { filter: { domain: "sensor" } } }, "editor.autarky", "editor.autarky_helper"),
    {
      name: "",
      type: "expandable",
      flatten: true,
      title: t("editor.display"),
      schema: [
        field(
          "lines",
          {
            select: {
              mode: "box",
              options: [
                { value: "curved", label: t("editor.lines_curved") },
                { value: "busbar", label: t("editor.lines_busbar") },
              ],
            },
          },
          "editor.lines",
        ),
        field(
          "max_consumers",
          { number: { min: 0, max: 8, mode: "box" } },
          "editor.max_consumers",
          "editor.max_consumers_helper",
        ),
        field(
          "threshold",
          { number: { min: 0, mode: "box", unit_of_measurement: "W" } },
          "editor.threshold",
          "editor.threshold_helper",
        ),
      ],
    },
    {
      name: "colors",
      type: "expandable",
      title: t("editor.colors"),
      schema: [
        field("solar", COLOR, "editor.color_solar"),
        field("grid", COLOR, "editor.color_grid"),
        field("battery", COLOR, "editor.color_battery"),
        field("consumer", COLOR, "editor.color_consumer"),
      ],
    },
  ];
};

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (typeof value === "object" && value !== null && !Array.isArray(value) && Object.keys(value).length === 0);

// Cleared fields come back as empty values. They are removed so the defaults apply again.
const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(prune);
  if (typeof value !== "object" || value === null) return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    const pruned = prune(v);
    if (!isEmpty(pruned)) out[k] = pruned;
  }
  return out;
};

export class PowerFlowCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, config: { state: true } };

  declare hass?: HomeAssistant;
  declare private config?: PowerFlowConfig;
  private schemaFor?: { language: string; schema: Field[] };

  // An invalid config makes HA switch to the YAML editor.
  setConfig(config: unknown): void {
    this.config = parseConfig(config);
  }

  private schema(hass: HomeAssistant): Field[] {
    if (this.schemaFor?.language !== hass.language) this.schemaFor = { language: hass.language, schema: schema(hass) };
    return this.schemaFor.schema;
  }

  protected render() {
    const hass = this.hass;
    if (!hass || !this.config) return nothing;
    return html`
      <ha-form
        .hass=${hass}
        .data=${this.config}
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

  private changed(ev: CustomEvent<{ value: PowerFlowConfig }>): void {
    ev.stopPropagation();
    const config = prune(ev.detail.value) as PowerFlowConfig;
    // A producer without a sensor isn't valid yet.
    if (config.producers) config.producers = config.producers.filter((p) => p.entity);
    if (config.producers?.length === 0) delete config.producers;
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}
