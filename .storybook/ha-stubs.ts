import * as mdi from "@mdi/js";
import { LitElement, css, html } from "lit";

const paths = mdi as Record<string, string>;

const iconPath = (icon: string | undefined): string => {
  const name = (icon ?? "").replace(/^mdi:/, "");
  const key = `mdi${name.replace(/(^|-)([a-z0-9])/g, (_, _dash, c: string) => c.toUpperCase())}`;
  return paths[key] ?? mdi.mdiHelpCircleOutline;
};

class HaIcon extends LitElement {
  static properties = { icon: {} };
  declare icon?: string;

  static styles = css`
    :host {
      display: inline-flex;
    }
    svg {
      width: var(--mdc-icon-size, 24px);
      height: var(--mdc-icon-size, 24px);
      fill: currentColor;
    }
  `;

  protected render() {
    return html`<svg viewBox="0 0 24 24"><path d=${iconPath(this.icon)}></path></svg>`;
  }
}

class HaStateIcon extends LitElement {
  static properties = { icon: {}, stateObj: { attribute: false } };
  declare icon?: string;
  declare stateObj?: { attributes: { icon?: string } };

  protected render() {
    return html`<ha-icon .icon=${this.icon ?? this.stateObj?.attributes.icon ?? "mdi:flash"}></ha-icon>`;
  }
}

class HaCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--ha-card-background, var(--card-background-color));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color));
      border-radius: var(--ha-card-border-radius, 12px);
      color: var(--primary-text-color);
    }
  `;

  protected render() {
    return html`<slot></slot>`;
  }
}

customElements.define("ha-icon", HaIcon);
customElements.define("ha-card", HaCard);
customElements.define("ha-state-icon", HaStateIcon);
