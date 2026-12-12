import { LitElement, css, html } from "lit";

// Stand-ins for the HA controls that custom card editors use. HA's card editor loads the real ones.

const buttonStyles = css`
  button {
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--primary-color);
  }
  button[disabled] {
    cursor: default;
    opacity: 0.38;
  }
`;

class MockHaIconButton extends LitElement {
  static properties = { label: {}, disabled: { type: Boolean, reflect: true } };
  declare label?: string;
  declare disabled: boolean;

  static styles = [
    buttonStyles,
    css`
      button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: inherit;
      }
      button:not([disabled]):hover {
        background: color-mix(in srgb, currentColor 8%, transparent);
      }
    `,
  ];

  protected render() {
    return html`<button
      aria-label=${this.label ?? ""}
      title=${this.label ?? ""}
      ?disabled=${this.disabled}
    >
      <slot></slot>
    </button>`;
  }
}

class MockHaButton extends LitElement {
  static styles = [
    buttonStyles,
    css`
      button {
        height: 32px;
        padding: 0 12px;
        border-radius: 9999px;
        font-weight: 500;
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
      }
      button:hover {
        background: color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
      ::slotted([slot="start"]) {
        --mdc-icon-size: 18px;
      }
    `,
  ];

  protected render() {
    return html`<button><slot name="start"></slot><slot></slot></button>`;
  }
}

// Opens its items under the trigger. Picking one sends `wa-select` with the item, like HA's.
class MockHaDropdown extends LitElement {
  static properties = { open: { state: true } };
  declare open: boolean;

  static styles = css`
    :host {
      position: relative;
    }
    .menu {
      position: absolute;
      z-index: 1;
      top: calc(100% + 4px);
      left: 0;
      min-width: 200px;
      padding: 4px 0;
      background: var(--card-background-color);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
  `;

  constructor() {
    super();
    this.open = false;
  }

  private pick = (e: Event) => {
    const item = (e.target as Element).closest("ha-dropdown-item");
    if (!item) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent("wa-select", { detail: { item } }));
  };

  protected render() {
    return html`<slot name="trigger" @click=${() => (this.open = !this.open)}></slot>
      <div class="menu" role="menu" ?hidden=${!this.open} @click=${this.pick}><slot></slot></div>`;
  }
}

class MockHaDropdownItem extends LitElement {
  declare value: string;

  static styles = css`
    :host {
      display: block;
      padding: 8px 16px;
      cursor: pointer;
    }
    :host(:hover) {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute("role", "menuitem");
  }

  protected render() {
    return html`<slot></slot>`;
  }
}

// Drags the children of its first child by the element matching `handle-selector`. Sends `item-moved` like HA's.
class MockHaSortable extends HTMLElement {
  private from?: number;

  private items(): Element[] {
    return [...(this.firstElementChild?.children ?? [])];
  }

  private index(e: Event): number {
    const items = this.items();
    return items.findIndex((item) => item.contains(e.target as Node));
  }

  private down = (e: PointerEvent) => {
    const selector = this.getAttribute("handle-selector");
    const handle = selector && (e.target as Element).closest(selector);
    const i = this.index(e);
    if (!handle || i < 0) return;
    this.items()[i]!.setAttribute("draggable", "true");
  };

  private start = (e: DragEvent) => {
    this.from = this.index(e);
    e.dataTransfer?.setData("text/plain", String(this.from));
  };

  private over = (e: DragEvent) => {
    if (this.from !== undefined) e.preventDefault();
  };

  private drop = (e: DragEvent) => {
    e.preventDefault();
    const to = this.index(e);
    const from = this.from;
    this.end();
    if (from === undefined || to < 0 || from === to) return;
    this.dispatchEvent(new CustomEvent("item-moved", { detail: { oldIndex: from, newIndex: to } }));
  };

  private end = () => {
    this.from = undefined;
    for (const item of this.items()) item.removeAttribute("draggable");
  };

  connectedCallback() {
    this.addEventListener("pointerdown", this.down);
    this.addEventListener("dragstart", this.start);
    this.addEventListener("dragover", this.over);
    this.addEventListener("drop", this.drop);
    this.addEventListener("dragend", this.end);
  }
}

customElements.define("ha-icon-button", MockHaIconButton);
customElements.define("ha-button", MockHaButton);
customElements.define("ha-dropdown", MockHaDropdown);
customElements.define("ha-dropdown-item", MockHaDropdownItem);
customElements.define("ha-sortable", MockHaSortable);
