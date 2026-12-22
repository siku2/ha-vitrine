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

// The icons HA picks for weather conditions.
const WEATHER_ICONS: Record<string, string> = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

class HaStateIcon extends LitElement {
  static properties = { icon: {}, stateObj: { attribute: false } };
  declare icon?: string;
  declare stateObj?: {
    entity_id?: string;
    state?: string;
    attributes: { icon?: string; device_class?: string };
  };

  protected render() {
    const s = this.stateObj;
    const attrs = s?.attributes;
    const weather = s?.entity_id?.startsWith("weather.") ? WEATHER_ICONS[s.state ?? ""] : undefined;
    const icon =
      this.icon ??
      attrs?.icon ??
      weather ??
      DEVICE_CLASS_ICONS[attrs?.device_class ?? ""] ??
      "mdi:flash";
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

// HA's dialog: a bottom sheet on small screens, a centered dialog otherwise.
class HaAdaptiveDialog extends LitElement {
  static properties = {
    open: { type: Boolean },
    headerTitle: { attribute: "header-title" },
    width: { reflect: true },
  };
  declare open: boolean;
  declare headerTitle?: string;
  declare width: string;

  constructor() {
    super();
    this.open = false;
    this.width = "medium";
  }

  private close = () => {
    this.open = false;
    this.dispatchEvent(new CustomEvent("closed"));
  };

  private onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") this.close();
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("keydown", this.onKey);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this.onKey);
  }

  static styles = css`
    :host {
      --ha-dialog-surface-background: var(--card-background-color);
    }
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgb(0 0 0 / 40%);
    }
    .panel {
      position: fixed;
      z-index: 11;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      flex-direction: column;
      width: min(580px, calc(100vw - 48px));
      max-height: calc(100vh - 48px);
      border-radius: 28px;
      color: var(--primary-text-color);
      background: var(--ha-dialog-surface-background);
      box-shadow: 0 8px 32px rgb(0 0 0 / 30%);
    }
    :host([width="large"]) .panel {
      width: min(1024px, calc(100vw - 48px));
    }
    header {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 12px 4px;
    }
    .title {
      flex: 1;
      font-size: 22px;
    }
    button {
      display: flex;
      padding: 8px;
      border: none;
      border-radius: 50%;
      color: inherit;
      background: none;
      cursor: pointer;
    }
    .content {
      overflow-y: auto;
      padding: 0 24px 24px;
    }
    @media (max-width: 870px), (max-height: 500px) {
      .panel {
        top: auto;
        bottom: 0;
        transform: translateX(-50%);
        width: 100vw;
        max-height: 90vh;
        border-radius: 28px 28px 0 0;
      }
      :host([width="large"]) .panel {
        width: 100vw;
      }
      .content {
        padding: 0 16px 16px;
      }
    }
  `;

  protected render() {
    if (!this.open) return html``;
    return html`<div class="scrim" @click=${this.close}></div>
      <div class="panel" role="dialog" aria-label=${this.headerTitle ?? ""}>
        <header>
          <slot name="headerNavigationIcon">
            <button aria-label="Close" @click=${this.close}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </slot>
          <span class="title">${this.headerTitle ?? html`<slot name="headerTitle"></slot>`}</span>
          <slot name="headerActionItems"></slot>
        </header>
        <div class="content"><slot></slot></div>
      </div>`;
  }
}

customElements.define("ha-adaptive-dialog", HaAdaptiveDialog);

class HaIconButton extends LitElement {
  static properties = { label: {} };
  declare label?: string;

  static styles = css`
    button {
      display: flex;
      padding: 8px;
      border: none;
      border-radius: 50%;
      color: inherit;
      background: none;
      cursor: pointer;
    }
  `;

  protected render() {
    return html`<button aria-label=${this.label ?? ""} title=${this.label ?? ""}>
      <slot></slot>
    </button>`;
  }
}

class HaDropdownItem extends LitElement {
  static properties = { value: {}, disabled: { type: Boolean } };
  declare value?: string;
  declare disabled: boolean;

  static styles = css`
    :host {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px;
      cursor: pointer;
      white-space: nowrap;
    }
    :host([disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
  `;

  protected render() {
    return html`<slot name="icon"></slot><slot></slot>`;
  }
}

// A menu that opens below its trigger and fires `wa-select` like Web Awesome's.
class HaDropdown extends LitElement {
  static properties = { open: { state: true } };
  declare open: boolean;

  constructor() {
    super();
    this.open = false;
  }

  private select = (e: Event) => {
    const item = (e.target as HTMLElement).closest("ha-dropdown-item");
    if (!item) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent("wa-select", { detail: { item } }));
  };

  static styles = css`
    :host {
      position: relative;
      display: inline-block;
    }
    .menu {
      position: absolute;
      right: 0;
      z-index: 1;
      padding: 4px 0;
      border-radius: 12px;
      background: var(--card-background-color);
      box-shadow: 0 4px 16px rgb(0 0 0 / 30%);
    }
  `;

  protected render() {
    return html`<slot name="trigger" @click=${() => (this.open = !this.open)}></slot>
      <div class="menu" ?hidden=${!this.open} @click=${this.select}><slot></slot></div>`;
  }
}

class WaDivider extends LitElement {
  static styles = css`
    :host {
      display: block;
      margin: 4px 0;
      border-top: 1px solid var(--divider-color);
    }
  `;
}

class HaIconButtonPrev extends HaIconButton {
  protected render() {
    return html`<button aria-label=${this.label ?? ""} title=${this.label ?? ""}>
      <ha-icon icon="mdi:arrow-left"></ha-icon>
    </button>`;
  }
}

for (const [tag, element] of [
  ["ha-icon-button", HaIconButton],
  ["ha-icon-button-prev", HaIconButtonPrev],
  ["ha-dropdown", HaDropdown],
  ["ha-dropdown-item", HaDropdownItem],
  ["wa-divider", WaDivider],
] as const) {
  if (!customElements.get(tag)) customElements.define(tag, element);
}

interface ShowDialog {
  dialogTag: string;
  dialogImport: () => Promise<unknown>;
  dialogParams?: unknown;
}

type Dialog = HTMLElement & { hass?: unknown; showDialog(params: unknown): void };

// Like HA's dialog manager: creates the dialog, gives it `hass` and removes it once closed.
window.addEventListener("show-dialog", async (e) => {
  const { dialogTag, dialogImport, dialogParams } = (e as CustomEvent<ShowDialog>).detail;
  const origin = e.composedPath()[0] as { hass?: unknown };
  await dialogImport();
  const dialog = document.createElement(dialogTag) as Dialog;
  dialog.hass = origin.hass;
  dialog.addEventListener("dialog-closed", () => dialog.remove(), { once: true });
  document.querySelector(".theme")?.append(dialog);
  dialog.showDialog(dialogParams);
});
