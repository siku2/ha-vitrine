import { LitElement, css, html, nothing } from "lit";
import { tokens } from "../design/tokens";
import type { HassEntity, HomeAssistant } from "../ha/hass";

// Icon on a tinted circle with name and state below, styled after the HA tile card.
// Sizes are in em, so setting font-size on the host scales the whole tile.
// With `stateObj`, HA picks the icon the same way as for its own cards, unless `icon` overrides it.
// `badge` shows a short text on the icon. Tiles that aren't `interactive` don't act as buttons.
export class VitrineTile extends LitElement {
  static properties = {
    icon: {},
    hass: { attribute: false },
    stateObj: { attribute: false },
    badge: {},
    interactive: { type: Boolean },
    name: {},
    state: {},
  };

  declare icon?: string;
  declare hass?: HomeAssistant;
  declare stateObj?: HassEntity;
  declare badge?: string;
  declare interactive: boolean;

  constructor() {
    super();
    this.interactive = true;
  }
  declare name?: string;
  declare state?: string;

  static styles = [
    tokens,
    css`
      :host {
        display: block;
        font-size: 14px;
        --tile-color: var(--vitrine-text);
      }
      .tile {
        box-sizing: border-box;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 0.43em 0.29em;
        border-radius: var(--vitrine-radius);
        outline: none;
        transition: background-color var(--vitrine-fade);
      }
      .tile.interactive {
        cursor: pointer;
      }
      .tile.interactive:hover {
        background: color-mix(in srgb, var(--tile-color) calc(var(--vitrine-hover-opacity) * 100%), transparent);
      }
      .tile:focus-visible {
        box-shadow: 0 0 0 2px var(--vitrine-focus);
      }
      .icon {
        position: relative;
        flex: none;
        width: 2.57em;
        height: 2.57em;
        margin-bottom: 0.43em;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--tile-color);
      }
      .icon::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--tile-color);
        opacity: var(--vitrine-icon-bg-opacity);
        transition: background-color var(--vitrine-fade);
      }
      .badge {
        position: absolute;
        right: -0.9em;
        bottom: -0.35em;
        padding: 0 0.45em;
        border-radius: 1em;
        font-size: 0.64em;
        line-height: 1.6;
        font-weight: var(--vitrine-weight-medium);
        color: var(--text-primary-color, #fff);
        background: var(--tile-color);
        box-shadow: 0 0 0 0.2em var(--ha-card-background, var(--card-background-color, transparent));
        white-space: nowrap;
      }
      ha-icon,
      ha-state-icon {
        position: relative;
        display: flex;
        --mdc-icon-size: 1.71em;
      }
      .name,
      .state {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .name {
        line-height: 1.43em;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text);
      }
      .state {
        font-size: 0.857em;
        line-height: 1.33em;
        color: var(--vitrine-text-secondary);
      }
    `,
  ];

  protected render() {
    return html`
      <div
        class="tile ${this.interactive ? "interactive" : ""}"
        role=${this.interactive ? "button" : "group"}
        tabindex=${this.interactive ? 0 : -1}
        @keydown=${this.onKeyDown}
      >
        <div class="icon">
          ${this.stateObj
            ? html`<ha-state-icon .hass=${this.hass} .stateObj=${this.stateObj} .icon=${this.icon}></ha-state-icon>`
            : html`<ha-icon .icon=${this.icon}></ha-icon>`}
          ${this.badge === undefined ? nothing : html`<span class="badge">${this.badge}</span>`}
        </div>
        <div class="name">${this.name}</div>
        <div class="state">${this.state}</div>
      </div>
    `;
  }

  private onKeyDown(event: KeyboardEvent): void {
    if (!this.interactive || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    this.click();
  }
}

if (!customElements.get("vitrine-tile")) customElements.define("vitrine-tile", VitrineTile);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-tile": VitrineTile;
  }
}
