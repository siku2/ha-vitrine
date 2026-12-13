import { LitElement, html } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { booleanSelector, booleanStyles } from "./boolean";
import { colorLabel, colorSelector } from "./color";
import { deviceLabel, deviceSelector, entityLabel, entitySelector } from "./entity";
import { type SelectorParams, fieldStyles, plain } from "./field";
import { numberSelector, numberStyles } from "./number";
import { optionLabel, selectSelector, selectStyles } from "./select";
import { iconSelector, imageSelector, textSelector } from "./text";

type Selector = Record<string, unknown>;

// Renders one selector of a form, like HA's `ha-selector`. Fires `value-changed`.
export class MockHaSelector extends LitElement {
  static properties = {
    hass: { attribute: false },
    selector: { attribute: false },
    value: { attribute: false },
    label: {},
    helper: {},
    required: { type: Boolean },
    context: { attribute: false },
  };
  declare hass: HomeAssistant;
  declare selector: Selector;
  declare value: unknown;
  declare label: string;
  declare helper?: string;
  declare required: boolean;
  declare context?: Record<string, unknown>;

  static styles = [fieldStyles, numberStyles, booleanStyles, selectStyles];

  private change(value: unknown) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  protected render() {
    const [type = "", config] = Object.entries(this.selector)[0] ?? [];
    const p: SelectorParams<never> = {
      hass: this.hass,
      config: config as never,
      value: this.value,
      label: this.label,
      helper: this.helper,
      required: this.required ?? false,
      context: this.context,
      change: (v) => this.change(v),
    };
    switch (type) {
      case "entity":
        return entitySelector(p);
      case "device":
        return deviceSelector(p);
      case "text":
        return textSelector(p);
      case "icon":
        return iconSelector(p);
      case "image":
        return imageSelector(p);
      case "number":
        return numberSelector(p);
      case "boolean":
        return booleanSelector(p);
      case "select":
        return selectSelector(p);
      // The attributes of the entity in the `filter_entity` context.
      case "attribute": {
        const id = p.context?.filter_entity;
        const st = typeof id === "string" ? this.hass.states[id] : undefined;
        const options = Object.keys(st?.attributes ?? {});
        return selectSelector({ ...p, config: { mode: "dropdown", options } as never });
      }
      case "ui_color":
        return colorSelector(p);
      case "object":
        return html`<mock-ha-selector-object
          .hass=${this.hass}
          .config=${config ?? {}}
          .value=${this.value}
          .label=${this.label}
          .helper=${this.helper}
          @value-changed=${(e: CustomEvent) => this.change(e.detail.value)}
        ></mock-ha-selector-object>`;
      default:
        return html`<div class="helper">The mock has no "${type}" selector.</div>`;
    }
  }
}

// The short text for a value in a list row, like HA's `formatSelectorValue`.
export const valueLabel = (
  hass: HomeAssistant,
  selector: Selector | undefined,
  value: unknown,
): string => {
  if (value === undefined || value === null || !selector) return "";
  const [type, config] = Object.entries(selector)[0] ?? [];
  if (type === "entity") return entityLabel(hass, plain(value));
  if (type === "device") return deviceLabel(hass, plain(value));
  if (type === "select") return optionLabel(config as never, value);
  if (type === "ui_color") return colorLabel(value);
  return plain(value);
};

customElements.define("mock-ha-selector", MockHaSelector);
