import { LitElement, css, html, nothing } from "lit";
import type { Field } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { fieldStyles, helper } from "./field";
import "./form";
import { formatValue } from "./selector";
import { t } from "./strings";

interface ObjectField {
  selector: Record<string, unknown>;
  label?: string;
  description?: string;
  required?: boolean;
}

interface ObjectConfig {
  fields?: Record<string, ObjectField>;
  multiple?: boolean;
  reorder?: boolean;
  label_field?: string;
  description_field?: string;
}

type Item = Record<string, unknown>;

// HA's object selector. HA edits list items in a dialog. The mock opens them inline.
export class MockHaSelectorObject extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    value: { attribute: false },
    label: {},
    helper: {},
    open: { state: true },
  };
  declare hass: HomeAssistant;
  declare config: ObjectConfig;
  declare value: unknown;
  declare label: string;
  declare helper?: string;
  declare open?: number;

  static styles = [
    fieldStyles,
    css`
      .items {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .item {
        border: 1px solid var(--divider-color);
        border-radius: var(--ha-card-border-radius, 12px);
      }
      .row {
        display: flex;
        align-items: center;
        min-height: 56px;
        padding: 0 4px 0 16px;
      }
      .text {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
      }
      .text span {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .secondary {
        font-size: 12px;
        color: var(--secondary-text-color);
      }
      .item mock-ha-form {
        padding: 8px 16px 16px;
        border-top: 1px solid var(--divider-color);
      }
      .add {
        all: unset;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-top: 8px;
        padding: 0 16px 0 12px;
        height: 40px;
        border-radius: 20px;
        color: var(--primary-color);
        font-weight: 500;
        cursor: pointer;
      }
      .add:hover {
        background: color-mix(in srgb, var(--primary-color) 8%, transparent);
      }
      .add:focus-visible {
        outline: 2px solid var(--primary-color);
      }
    `,
  ];

  private get fields(): [string, ObjectField][] {
    return Object.entries(this.config.fields ?? {});
  }

  private get schema(): (Field & { required?: boolean })[] {
    return this.fields.map(([name, f]) => ({ name, selector: f.selector, required: f.required }));
  }

  private computeLabel = (field: Field) => this.config.fields?.[field.name]?.label;
  private computeHelper = (field: Field) => this.config.fields?.[field.name]?.description;

  private emit(value: unknown) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  private form(item: Item, change: (item: Item) => void) {
    return html`<mock-ha-form
      .hass=${this.hass}
      .data=${item}
      .schema=${this.schema}
      .computeLabel=${this.computeLabel}
      .computeHelper=${this.computeHelper}
      @value-changed=${(e: CustomEvent) => change(e.detail.value)}
    ></mock-ha-form>`;
  }

  private text(item: Item, name: string | undefined) {
    return name ? formatValue(this.hass, this.config.fields?.[name]?.selector, item[name]) : "";
  }

  private list() {
    const items = Array.isArray(this.value) ? (this.value as Item[]) : [];
    const labelField = this.config.label_field ?? this.fields[0]?.[0];
    const set = (next: Item[]) => this.emit(next);
    const move = (i: number, by: number) => {
      const next = [...items];
      const [item] = next.splice(i, 1);
      next.splice(i + by, 0, item!);
      if (this.open === i) this.open = i + by;
      set(next);
    };
    const remove = (i: number) => {
      this.open = undefined;
      set(items.filter((_, j) => j !== i));
    };
    // HA adds the item right away and opens it, so it is in the config before its required fields are set.
    const add = () => {
      this.open = items.length;
      set([...items, {}]);
    };
    return html`
      <div class="title">${this.label}</div>
      <div class="items">
        ${items.map(
          (item, i) =>
            html`<div class="item">
              <div class="row">
                <div class="text">
                  <span>${this.text(item, labelField)}</span>
                  <span class="secondary">${this.text(item, this.config.description_field)}</span>
                </div>
                ${
                  this.config.reorder
                    ? html`<button
                          class="icon-button"
                          aria-label=${t("move_up")}
                          ?disabled=${i === 0}
                          @click=${() => move(i, -1)}
                        >
                          <ha-icon icon="mdi:arrow-up"></ha-icon></button
                        ><button
                          class="icon-button"
                          aria-label=${t("move_down")}
                          ?disabled=${i === items.length - 1}
                          @click=${() => move(i, 1)}
                        >
                          <ha-icon icon="mdi:arrow-down"></ha-icon>
                        </button>`
                    : nothing
                }
                <button
                  class="icon-button"
                  aria-label=${t("edit")}
                  aria-expanded=${this.open === i}
                  @click=${() => (this.open = this.open === i ? undefined : i)}
                >
                  <ha-icon icon="mdi:pencil"></ha-icon>
                </button>
                <button class="icon-button" aria-label=${t("remove")} @click=${() => remove(i)}>
                  <ha-icon icon="mdi:delete"></ha-icon>
                </button>
              </div>
              ${this.open === i ? this.form(item, (next) => set(items.map((x, j) => (j === i ? next : x)))) : nothing}
            </div>`,
        )}
      </div>
      <button class="add" @click=${add}><ha-icon icon="mdi:plus"></ha-icon>${t("add")}</button>
      ${helper(this.helper)}
    `;
  }

  protected render() {
    if (!this.config.fields)
      return html`<div class="helper">The mock needs "fields" for an object selector.</div>`;
    if (this.config.multiple) return this.list();
    const item = (this.value ?? {}) as Item;
    return html`<div class="title">${this.label}</div>
      ${this.form(item, (next) => this.emit(next))} ${helper(this.helper)}`;
  }
}

customElements.define("mock-ha-selector-object", MockHaSelectorObject);
