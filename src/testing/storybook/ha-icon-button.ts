import { LitElement, css, html, svg } from "lit";

class HaSvgIcon extends LitElement {
  static properties = { path: {} };
  declare path?: string;

  static styles = css`
    :host {
      display: inline-flex;
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
      vertical-align: middle;
      fill: currentColor;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `;

  protected render() {
    return html`<svg viewBox="0 0 24 24">${svg`<path d=${this.path ?? ""}></path>`}</svg>`;
  }
}

class HaIconButton extends LitElement {
  static properties = {
    path: {},
    label: {},
    disabled: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
  };
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  declare path?: string;
  declare label?: string;
  declare disabled: boolean;
  // Set while its menu is open.
  declare selected: boolean;

  static styles = css`
    :host {
      display: inline-block;
    }
    button {
      position: relative;
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      padding: 0;
      border: none;
      border-radius: 50%;
      color: inherit;
      background: none;
      cursor: pointer;
    }
    button[disabled] {
      cursor: default;
      opacity: 0.38;
    }
    button:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: -4px;
    }
    button::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: currentColor;
      opacity: 0;
    }
    button:not([disabled]):hover::after,
    :host([selected]) button::after {
      opacity: 0.1;
    }
  `;

  protected render() {
    return html`<button
      aria-label=${this.label ?? ""}
      title=${this.label ?? ""}
      ?disabled=${this.disabled}
    >
      ${this.path ? html`<ha-svg-icon .path=${this.path}></ha-svg-icon>` : html`<slot></slot>`}
    </button>`;
  }
}

customElements.define("ha-svg-icon", HaSvgIcon);
customElements.define("ha-icon-button", HaIconButton);
