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

// The icons HA picks for sensor device classes.
const DEVICE_CLASS_ICONS: Record<string, string> = {
  temperature: "mdi:thermometer",
  humidity: "mdi:water-percent",
  carbon_dioxide: "mdi:molecule-co2",
  atmospheric_pressure: "mdi:thermometer-lines",
  volatile_organic_compounds_parts: "mdi:molecule",
  radon: "mdi:radioactive",
};

class HaStateIcon extends LitElement {
  static properties = { icon: {}, stateObj: { attribute: false } };
  declare icon?: string;
  declare stateObj?: { attributes: { icon?: string; device_class?: string } };

  protected render() {
    const attrs = this.stateObj?.attributes;
    const icon =
      this.icon ?? attrs?.icon ?? DEVICE_CLASS_ICONS[attrs?.device_class ?? ""] ?? "mdi:flash";
    return html`<ha-icon .icon=${icon}></ha-icon>`;
  }
}

class HaCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      background: var(--ha-card-background, var(--card-background-color));
      border: var(--ha-card-border-width, 1px) solid
        var(--ha-card-border-color, var(--divider-color));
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
