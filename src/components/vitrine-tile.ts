import { LitElement, css, html, nothing } from "lit";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HassEntityState } from "~/ha/hass";

// Icon on a tinted circle with name and state below, styled after the HA tile card.
// Sizes are in em, so setting font-size on the host scales the whole tile.
// With `stateObj`, HA picks the icon the same way as for its own cards, unless `icon` overrides it.
// `badge` shows a short text on the icon. Tiles that aren't `interactive` don't act as buttons.
// `stateIcon` sits before the state, or after it with `stateIconEnd`. Screen readers read `stateIconLabel` for it.
export class VitrineTile extends LitElement {
  static properties = {
    icon: {},
    stateObj: { attribute: false },
    badge: {},
    interactive: { type: Boolean },
    name: {},
    state: { attribute: false },
    stateIcon: {},
    stateIconLabel: {},
    stateIconEnd: { type: Boolean },
  };

  declare icon?: string;
  declare stateObj?: HassEntityState;
  declare badge?: string;
  declare interactive: boolean;

  constructor() {
    super();
    this.interactive = true;
    this.stateIconEnd = false;
  }
  declare name?: string;
  declare state?: unknown;
  declare stateIcon?: string;
  declare stateIconLabel?: string;
  declare stateIconEnd: boolean;

  static styles = [
    tokens,
    interactiveStyles,
    css`
      :host {
        display: block;
        font-size: var(--ha-font-size-m);
        --tile-color: var(--vitrine-text);
      }
      .tile {
        box-sizing: border-box;
        width: 100%;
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
        --vitrine-hover-color: var(--tile-color);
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
        inset-inline-end: -0.9em;
        bottom: -0.35em;
        padding: 0 0.45em;
        border-radius: 1em;
        font-size: 0.64em;
        line-height: 1.6;
        font-weight: var(--ha-font-weight-medium);
        color: var(--text-primary-color);
        background: var(--tile-color);
        box-shadow: 0 0 0 0.2em var(--vitrine-card-background);
        white-space: nowrap;
      }
      .icon ha-icon,
      .icon ha-state-icon {
        position: relative;
        display: flex;
        --mdc-icon-size: 1.71em;
      }
      .name,
      .state-text {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .name {
        line-height: 1.43em;
        font-weight: var(--ha-font-weight-medium);
        color: var(--vitrine-text);
      }
      .state {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.2em;
        max-width: 100%;
        font-size: 0.857em;
        line-height: 1.33em;
        color: var(--vitrine-text-secondary);
      }
      .state ha-icon {
        flex: none;
        display: flex;
        --mdc-icon-size: 1.15em;
      }
    `,
  ];

  protected render() {
    const content = this.renderContent();
    return this.interactive
      ? html`<button class="tile interactive">${content}</button>`
      : html`<div class="tile" role="group">${content}</div>`;
  }

  private renderContent() {
    return html`
      <div class="icon">
        ${
          this.stateObj
            ? html`<ha-state-icon .stateObj=${this.stateObj} .icon=${this.icon}></ha-state-icon>`
            : html`<ha-icon .icon=${this.icon}></ha-icon>`
        }
        ${this.badge === undefined ? nothing : html`<span class="badge">${this.badge}</span>`}
      </div>
      <div class="name">${this.name}</div>
      <div class="state">
        ${this.stateIconEnd ? nothing : this.renderStateIcon()}
        <span class="state-text">${this.state}</span>
        ${this.stateIconEnd ? this.renderStateIcon() : nothing}
      </div>
    `;
  }

  private renderStateIcon() {
    if (!this.stateIcon) return nothing;
    return html`<ha-icon
      .icon=${this.stateIcon}
      role="img"
      aria-label=${this.stateIconLabel ?? nothing}
    ></ha-icon>`;
  }
}

if (!customElements.get("vitrine-tile")) customElements.define("vitrine-tile", VitrineTile);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-tile": VitrineTile;
  }
}
