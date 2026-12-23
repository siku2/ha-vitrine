import { LitElement, type TemplateResult, css, html } from "lit";
import { live } from "lit/directives/live.js";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import { markStyles } from "./mark";

export interface FilterOption<T extends string = string> {
  value: T;
  label: string;
  // Has to go into the `icon` slot.
  icon: TemplateResult;
}

export class FilterChangeEvent<T extends string = string> extends Event {
  constructor(readonly selected: ReadonlySet<T>) {
    super("filter-change", { bubbles: true, composed: true });
  }
}

// A menu of checkboxes that shows everything until one is picked. Fires `filter-change`.
export class VitrineFilterMenu extends LitElement {
  static properties = {
    options: { attribute: false },
    selected: { attribute: false },
    all: {},
    count: { attribute: false },
  };
  declare options: readonly FilterOption[];
  declare selected: ReadonlySet<string>;
  // The text for no selection.
  declare all: string;
  // The text for more than one.
  declare count: (count: number) => string;

  constructor() {
    super();
    this.options = [];
    this.selected = new Set();
    this.all = "";
    this.count = String;
  }

  private get text(): string {
    if (this.selected.size === 0) return this.all;
    if (this.selected.size > 1) return this.count(this.selected.size);
    return this.options.find((o) => this.selected.has(o.value))?.label ?? this.count(1);
  }

  private select = (e: CustomEvent<{ item: { value?: string } }>): void => {
    // Keeps the menu open for picking more.
    e.preventDefault();
    const { value } = e.detail.item;
    const next = new Set(value ? this.selected : []);
    if (value && !next.delete(value)) next.add(value);
    this.dispatchEvent(new FilterChangeEvent(next));
    // The menu has already changed the checkbox.
    this.requestUpdate();
  };

  protected render() {
    return html`<ha-dropdown placement="bottom-start" @wa-select=${this.select}>
      <button slot="trigger" class="trigger interactive ${this.selected.size > 0 ? "on" : ""}">
        <span>${this.text}</span><ha-icon icon="mdi:menu-down"></ha-icon>
      </button>
      <ha-dropdown-item type="checkbox" value="" .checked=${live(this.selected.size === 0)}>
        ${this.all}
      </ha-dropdown-item>
      ${this.options.map(
        (o) =>
          html`<ha-dropdown-item
            type="checkbox"
            .value=${o.value}
            .checked=${live(this.selected.has(o.value))}
          >
            ${o.icon}${o.label}
          </ha-dropdown-item>`,
      )}
    </ha-dropdown>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    markStyles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      .trigger {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        box-sizing: border-box;
        width: 100%;
        height: 36px;
        padding: 0 8px 0 12px;
        border: 1px solid var(--vitrine-divider);
        border-radius: var(--ha-border-radius-md);
        font-size: var(--ha-font-size-s);
        --mdc-icon-size: 18px;
      }
      .trigger.on {
        border-color: transparent;
        background: color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
      .trigger span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      ha-icon {
        display: flex;
      }
    `,
  ];
}

if (!customElements.get("vitrine-filter-menu"))
  customElements.define("vitrine-filter-menu", VitrineFilterMenu);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-filter-menu": VitrineFilterMenu;
  }
}
