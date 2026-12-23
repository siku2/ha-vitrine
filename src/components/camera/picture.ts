import { LitElement, css, html, nothing } from "lit";
import "~/components/crop";
import type { Audio } from "~/components/player/audio";
import { messageStyles } from "~/components/player/message";
import type { Playback } from "~/components/player/playback";
import type { Crop } from "~/design/crop";
import { type Footage, recordingAt } from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import type { StreamFailedEvent } from "./live";
import "./live";
import { cameraRatio } from "./ratio";
import type { FootageSource } from "./source";

// One camera's live or recorded picture at the time of `playback`.
// Fires `frame-time`, `waiting-change` and `sound-blocked`.
export class VitrineCameraPicture extends LitElement {
  static properties = {
    hass: { attribute: false },
    source: { attribute: false },
    entity: {},
    footage: { attribute: false },
    // The object stays the same while its time moves, so every render of the host counts.
    playback: { attribute: false, hasChanged: () => true },
    audio: { attribute: false },
    crop: { attribute: false },
    small: { type: Boolean },
    follows: { type: Boolean },
    lost: { type: Boolean },
    failed: { state: true },
  };
  declare hass?: HomeAssistant;
  // Undefined for a camera without recordings.
  declare source?: FootageSource;
  declare entity?: string;
  // This camera's own footage. The clock can run on the footage of several cameras.
  declare footage?: Footage;
  declare playback?: Playback;
  declare audio?: Audio;
  declare crop?: Crop;
  // Too small for text.
  declare small?: boolean;
  // Another camera runs the clock.
  declare follows?: boolean;
  // The recordings couldn't be loaded.
  declare lost?: boolean;
  // The live stream shows an error.
  declare failed?: boolean;

  private message(hass: HomeAssistant, entity: string, playback: Playback): string | undefined {
    if (playback.showsLive)
      return hass.states[entity]?.state === "unavailable" ? t("camera.offline") : undefined;
    if (this.lost) return t("footage.failed");
    const gap = this.footage && !recordingAt(this.footage.recordings, playback.time);
    return gap && !playback.scrubbing ? t("no_recording") : undefined;
  }

  protected render() {
    const { hass, source, entity, playback, audio, footage } = this;
    if (!hass || !entity || !playback || !audio) return nothing;
    const { time: at, playing, speed, scrubbing, seeks } = playback;
    const message = this.small ? undefined : this.message(hass, entity, playback);
    const picture = playback.showsLive
      ? html`<vitrine-camera-live
          .hass=${hass}
          .entity=${entity}
          .muted=${audio.muted}
          .volume=${audio.volume}
          .paused=${playback.held}
          @stream-failed=${(e: StreamFailedEvent) => (this.failed = e.failed)}
        ></vitrine-camera-live>`
      : source?.recorded(
          entity,
          {
            at,
            playing,
            speed,
            scrubbing,
            seeks,
            ...audio,
            ...(this.follows && { follows: true }),
          },
          footage,
          !!this.crop,
        );
    return html`<vitrine-crop
        .crop=${playback.showsLive && this.failed ? undefined : this.crop}
        .ratio=${cameraRatio(entity)}
        @ratio-change=${() => this.requestUpdate()}
        >${picture}</vitrine-crop
      >${message ? html`<div class="message">${message}</div>` : nothing}`;
  }

  static styles = [
    messageStyles,
    css`
      :host {
        position: relative;
        display: block;
      }
      :host > * {
        position: absolute;
        inset: 0;
      }
    `,
  ];
}

if (!customElements.get("vitrine-camera-picture"))
  customElements.define("vitrine-camera-picture", VitrineCameraPicture);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-camera-picture": VitrineCameraPicture;
  }
}
