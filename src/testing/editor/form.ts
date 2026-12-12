import { LitElement, css, html } from "lit";
import type { Field } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import "./selector";

type Data = Record<string, unknown>;

// HA's labels for common field names.
const GENERIC: Record<string, string> = {
  entity: "Entity",
  name: "Name",
  icon: "Icon",
  title: "Title",
};

// Renders a form schema, like HA's `ha-form`. Fires `value-changed` with the whole data.
export class MockHaForm extends LitElement {
  static properties = {
    hass: { attribute: false },
    data: { attribute: false },
    schema: { attribute: false },
    computeLabel: { attribute: false },
    computeHelper: { attribute: false },
  };
  declare hass: HomeAssistant;
  declare data?: Data;
  declare schema: (Field & { required?: boolean })[];
  declare computeLabel?: (field: Field) => string | undefined;
  declare computeHelper?: (field: Field) => string | undefined;

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    details {
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    summary {
      display: flex;
      align-items: center;
      min-height: 48px;
      padding: 0 8px 0 16px;
      font-size: 16px;
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    summary ha-icon {
      margin-left: auto;
      color: var(--secondary-text-color);
      transition: transform 0.15s;
    }
    details[open] summary ha-icon {
      transform: rotate(180deg);
    }
    summary:focus-visible {
      outline: 2px solid var(--primary-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    details > mock-ha-form {
      padding: 8px 16px 16px;
    }
  `;

  private get values(): Data {
    return this.data ?? {};
  }

  private emit(update: Data) {
    const value = { ...this.values, ...update };
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  }

  private label(field: Field): string {
    return this.computeLabel?.(field) ?? GENERIC[field.name] ?? field.name;
  }

  // Each context key names another field of this form, like HA's `ha-form`.
  private context(field: Field): Data | undefined {
    if (!field.context) return undefined;
    return Object.fromEntries(
      Object.entries(field.context).map(([key, name]) => [key, this.values[name]]),
    );
  }

  private expandable(field: Field) {
    const flat = field.flatten || !field.name;
    const data = flat ? this.values : ((this.values[field.name] as Data | undefined) ?? {});
    const change = (e: CustomEvent) => {
      e.stopPropagation();
      this.emit(flat ? e.detail.value : { [field.name]: e.detail.value });
    };
    return html`<details>
      <summary>
        ${field.title ?? this.label(field)}<ha-icon icon="mdi:chevron-down"></ha-icon>
      </summary>
      <mock-ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${field.schema ?? []}
        .computeLabel=${this.computeLabel}
        .computeHelper=${this.computeHelper}
        @value-changed=${change}
      ></mock-ha-form>
    </details>`;
  }

  protected render() {
    return this.schema.map((field) =>
      field.type === "expandable"
        ? this.expandable(field)
        : html`<mock-ha-selector
            .hass=${this.hass}
            .selector=${field.selector ?? {}}
            .value=${this.values[field.name]}
            .label=${this.label(field)}
            .helper=${this.computeHelper?.(field)}
            .required=${field.required ?? false}
            .context=${this.context(field)}
            @value-changed=${(e: CustomEvent) => this.emit({ [field.name]: e.detail.value })}
          ></mock-ha-selector>`,
    );
  }
}

customElements.define("mock-ha-form", MockHaForm);
// For card editors that render `ha-form` themselves.
customElements.define("ha-form", class extends MockHaForm {});
