import { LitElement, css, html } from "lit";
import "~/testing/storybook/ha-dropdown";
import "~/testing/storybook/ha-icon-button";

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

customElements.define("ha-button", MockHaButton);
customElements.define("ha-sortable", MockHaSortable);
