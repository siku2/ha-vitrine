import "@home-assistant/webawesome/dist/components/divider/divider.js";
import Dropdown from "@home-assistant/webawesome/dist/components/dropdown/dropdown.js";
import DropdownItem from "@home-assistant/webawesome/dist/components/dropdown-item/dropdown-item.js";
import { css, html } from "lit";

class HaDropdown extends Dropdown {
  constructor() {
    super();
    this.dropdownTag = "ha-dropdown";
    this.dropdownItemTag = "ha-dropdown-item";
    this.addEventListener("wa-show", () => this.select(true));
    this.addEventListener("wa-hide", () => this.select(false));
  }

  private select(selected: boolean): void {
    this.querySelector("ha-icon-button[slot=trigger]")?.toggleAttribute("selected", selected);
  }

  static styles = [
    Dropdown.styles,
    css`
      :host {
        font-size: var(--ha-font-size-m);
        --wa-color-surface-raised: var(--card-background-color);
      }
      #menu {
        padding: var(--ha-space-1);
        --auto-size-available-width: calc(var(--safe-width) - var(--ha-space-5));
      }
      wa-popup::part(popup) {
        z-index: 200;
      }
    `,
  ];
}

class HaDropdownItem extends DropdownItem {
  static styles = [
    DropdownItem.styles,
    css`
      :host {
        min-height: var(--ha-space-10);
        overflow-wrap: break-word;
      }
      #check {
        visibility: visible;
        flex-shrink: 0;
        color: var(--ha-color-border-neutral-normal);
      }
      #check.checked {
        color: var(--ha-color-fill-primary-loud-resting);
      }
      #icon ::slotted(*) {
        color: var(--ha-color-on-neutral-normal);
      }
      :host([selected]) {
        font-weight: var(--ha-font-weight-medium);
        color: var(--primary-color);
        background-color: var(--ha-color-fill-primary-quiet-resting);
      }
      :host([selected]:hover) {
        background-color: var(--ha-color-fill-primary-quiet-hover);
      }
    `,
  ];

  static properties = { selected: { type: Boolean, reflect: true } };
  declare selected: boolean;

  protected renderCheckboxIcon() {
    return html`<ha-icon
      id="check"
      part="checkmark"
      class=${this.checked ? "checked" : ""}
      icon=${this.checked ? "mdi:checkbox-marked" : "mdi:checkbox-blank-outline"}
    ></ha-icon>`;
  }
}

customElements.define("ha-dropdown", HaDropdown);
customElements.define("ha-dropdown-item", HaDropdownItem);
