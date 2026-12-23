import { LitElement, css, html, nothing } from "lit";
import "~/components/crop";
import { type Crop, cropRatio } from "~/design/crop";
import { toInstant } from "~/design/epoch";
import { KIND_ICONS, type Session } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatAgo } from "~/ha/time";
import { localize as t } from "~/i18n";
import { DEFAULT_RATIO, cameraRatio } from "./ratio";
import "./still";

// A narrower crop gets black bars, or the card would be very high.
const MIN_RATIO = 1 / 2;

// A camera's current picture as a button, with its name and last event.
export class VitrineCameraTile extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: {},
    name: {},
    last: { attribute: false },
    crop: { attribute: false },
  };
  declare hass?: HomeAssistant;
  declare entity?: string;
  declare name?: string;
  declare last?: Session;
  declare crop?: Crop;

  // A cropped tile has the aspect ratio of what is left.
  protected willUpdate(): void {
    const { entity, crop } = this;
    this.style.aspectRatio = String(
      entity && crop ? Math.max(cropRatio(cameraRatio(entity), crop), MIN_RATIO) : DEFAULT_RATIO,
    );
  }

  private renderLast(hass: HomeAssistant, last: Session) {
    const [kind] = last.kinds;
    return html`<span class="last">
      <ha-icon .icon=${KIND_ICONS[kind]} role="img" aria-label=${t(`detection.${kind}`)}></ha-icon>
      ${formatAgo(hass, toInstant(last.start))}
    </span>`;
  }

  protected render() {
    const { hass, entity } = this;
    if (!hass || !entity) return nothing;
    return html`<button class="interactive">
      <vitrine-crop
        .crop=${this.crop}
        .ratio=${cameraRatio(entity)}
        @ratio-change=${() => this.requestUpdate()}
      >
        <vitrine-camera-still .hass=${hass} .entity=${entity}></vitrine-camera-still>
      </vitrine-crop>
      <span class="caption">
        <span class="name">${this.name}</span>
        ${this.last ? this.renderLast(hass, this.last) : nothing}
      </span>
    </button>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    css`
      :host {
        display: block;
      }
      button {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #000;
      }
      vitrine-crop {
        position: absolute;
        inset: 0;
      }
      button:hover {
        background: #000;
      }
      /* The picture covers the usual hover tint and focus ring. */
      button::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        transition: background-color var(--vitrine-fade);
      }
      button:hover::after {
        background: rgb(255 255 255 / 8%);
      }
      button:focus-visible::after {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .caption {
        position: absolute;
        inset: auto 0 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 24px 12px 8px;
        color: #fff;
        background: linear-gradient(transparent, rgb(0 0 0 / 60%));
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: var(--ha-font-size-m);
        font-weight: var(--ha-font-weight-medium);
      }
      .last {
        flex: none;
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: var(--ha-font-size-s);
        --mdc-icon-size: 16px;
      }
      ha-icon {
        display: flex;
      }
    `,
  ];
}

if (!customElements.get("vitrine-camera-tile"))
  customElements.define("vitrine-camera-tile", VitrineCameraTile);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-camera-tile": VitrineCameraTile;
  }
}
