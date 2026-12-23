import { LitElement, css, html, nothing } from "lit";
import { toInstant } from "~/design/epoch";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import type { Audio } from "./audio";
import {
  controlButton,
  controlStyles,
  speedControl,
  transportControls,
  volumeControls,
} from "./controls";
import type { Playback } from "./playback";

// The controls hide after this long while the video plays.
const HIDE_MS = 3_000;
const DOUBLE_TAP_MS = 300;

// Fires when the user mutes or changes the volume.
export class AudioChangeEvent extends Event {
  constructor(readonly audio: Audio) {
    super("audio-change", { bubbles: true, composed: true });
  }
}

// Fires when the user switches between the cropped and the whole picture.
export class CropToggleEvent extends Event {
  constructor(readonly cropped: boolean) {
    super("crop-toggle", { bubbles: true, composed: true });
  }
}

// Player controls on top of the picture in the slot, like in video apps. `playback` belongs to the
// host, so a timeline and the picture can share it. Fires `audio-change`
// and `crop-toggle`.
export class VitrinePlayer extends LitElement {
  static properties = {
    hass: { attribute: false },
    // The object stays the same while its time moves, so every render of the host counts.
    playback: { attribute: false, hasChanged: () => true },
    audio: { attribute: false },
    offline: { type: Boolean },
    cropped: { attribute: false },
    active: { state: true },
  };
  declare hass?: HomeAssistant;
  declare playback?: Playback;
  declare audio: Audio;
  // There is no live picture.
  declare offline: boolean;
  // Undefined for a picture without a crop.
  declare cropped?: boolean;
  // Whether the controls show.
  declare active: boolean;

  private timer?: ReturnType<typeof setTimeout>;
  private menuOpen = false;
  private lastTap = 0;

  constructor() {
    super();
    this.audio = { muted: true, volume: 1 };
    this.offline = false;
    this.active = false;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.show();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearTimeout(this.timer);
  }

  protected updated(): void {
    // The speed menu doesn't report that it closed when it goes away with the recording.
    if (this.playback?.live) this.menuOpen = false;
  }

  private show = (): void => {
    this.active = true;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (this.menuOpen || (this.playback && !this.playback.playing)) this.show();
      else this.hide();
    }, HIDE_MS);
  };

  private hide = (): void => {
    if (this.menuOpen) return;
    clearTimeout(this.timer);
    this.active = false;
  };

  private onMove = (e: PointerEvent): void => {
    if (e.pointerType === "mouse") this.show();
  };

  private onLeave = (e: PointerEvent): void => {
    if (e.pointerType === "mouse") this.hide();
  };

  // The mouse plays and pauses. On touch, a tap toggles the controls and a double tap skips.
  private onClick = (e: PointerEvent): void => {
    const playback = this.playback;
    if (!playback || (e.target as Element).closest("button, input, ha-dropdown")) return;
    if (e.pointerType === "mouse") {
      playback.toggle();
      return;
    }
    if (e.timeStamp - this.lastTap < DOUBLE_TAP_MS) {
      const box = this.getBoundingClientRect();
      playback.skip(e.clientX < box.left + box.width / 2 ? -1 : 1);
      this.show();
    } else if (this.active) this.hide();
    else this.show();
    this.lastTap = e.timeStamp;
  };

  private onMenu(open: boolean): void {
    this.menuOpen = open;
    this.show();
  }

  private setAudio(audio: Audio): void {
    this.dispatchEvent(new AudioChangeEvent(audio));
  }

  private renderTransport(playback: Playback) {
    return html`<div class="transport fade">${transportControls(playback)}</div>`;
  }

  // The picture's time always shows. The rest of the bar hides with the controls.
  private renderBar(hass: HomeAssistant, playback: Playback) {
    const { audio, offline, cropped } = this;
    const live = playback.live;
    if (live && offline) return nothing;
    return html`<div class="bar">
      ${
        live
          ? html`<span class="pill live">${t("live")}</span>`
          : html`<span class="pill time"
                >${formatTime(hass, toInstant(playback.time), { timeStyle: "medium" })}</span
              >
              <button
                class="pill interactive fade"
                title=${t("go_live")}
                aria-label=${t("go_live")}
                @click=${() => playback.goLive()}
              >
                <ha-icon icon="mdi:broadcast"></ha-icon>${t("live")}
              </button>`
      }
      <div class="options fade">
        ${live ? nothing : speedControl(playback, (open) => this.onMenu(open))}
        ${volumeControls(audio, (next) => this.setAudio(next))}
        ${
          cropped === undefined
            ? nothing
            : controlButton(
                cropped ? "mdi:image-outline" : "mdi:crop",
                cropped ? t("show_whole_picture") : t("show_cropped_picture"),
                () => this.dispatchEvent(new CropToggleEvent(!cropped)),
              )
        }
      </div>
    </div>`;
  }

  protected render() {
    const { hass, playback } = this;
    if (!hass || !playback) return nothing;
    return html`<div
      class="player ${this.active && !playback.scrubbing ? "active" : ""}"
      @pointermove=${this.onMove}
      @pointerleave=${this.onLeave}
      @click=${this.onClick}
      @focusin=${this.show}
    >
      <slot></slot>
      <div class="scrim fade"></div>
      ${playback.waiting ? html`<div class="spinner"></div>` : nothing}
      ${this.renderTransport(playback)} ${this.renderBar(hass, playback)}
    </div>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    controlStyles,
    css`
      :host {
        display: block;
        aspect-ratio: 16 / 9;
        --vitrine-hover-color: #fff;
        --vitrine-hover-opacity: 0.2;
        --vitrine-focus: #fff;
      }
      ha-icon {
        display: flex;
      }
      .player {
        container-type: inline-size;
        position: relative;
        height: 100%;
        overflow: hidden;
        border-radius: var(--player-radius, var(--vitrine-radius));
        color: #fff;
        background: #000;
        user-select: none;
        /* No zoom on a double tap. */
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      ::slotted(*),
      .scrim {
        position: absolute;
        inset: 0;
      }
      .fade {
        opacity: 0;
        pointer-events: none;
        transition: opacity var(--vitrine-fade);
      }
      .active .fade {
        opacity: 1;
      }
      .active .fade:not(.scrim) {
        pointer-events: auto;
      }
      .scrim {
        background: rgb(0 0 0 / 35%);
      }
      .transport {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        align-items: center;
        gap: clamp(4px, 2.5cqi, 24px);
      }
      .control {
        filter: drop-shadow(0 0 2px rgb(0 0 0 / 50%));
      }
      .control.main {
        padding: 12px;
        --mdc-icon-size: 40px;
      }
      /* A ring around the play button. */
      .spinner {
        position: absolute;
        top: calc(50% - 32px);
        left: calc(50% - 32px);
        box-sizing: border-box;
        width: 64px;
        height: 64px;
        border: 3px solid rgb(255 255 255 / 30%);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        pointer-events: none;
      }
      @keyframes spin {
        to {
          transform: rotate(1turn);
        }
      }
      .bar {
        position: absolute;
        inset: auto 8px 4px;
        display: flex;
        align-items: center;
        gap: 4px;
        min-height: 44px;
        pointer-events: none;
      }
      .options {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-inline-start: auto;
      }
      .pill.time {
        background: rgb(0 0 0 / 55%);
      }
      input {
        width: 80px;
        accent-color: #fff;
      }
    `,
  ];
}

if (!customElements.get("vitrine-player")) customElements.define("vitrine-player", VitrinePlayer);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-player": VitrinePlayer;
  }
}
