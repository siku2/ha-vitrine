import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { playVideo } from "~/components/player/audio";
import { WaitingEvent } from "~/components/player/playback";
import "./still";

declare global {
  interface Window {
    loadCardHelpers?: () => Promise<{ createCardElement(config: object): HTMLElement }>;
  }
}

let stream: Promise<unknown> | undefined;

// HA loads its camera player with its own cards. Creating one loads it.
const loadStream = (): Promise<unknown> => {
  stream ??= (async () => {
    if (!customElements.get("ha-camera-stream")) {
      const helpers = await window.loadCardHelpers?.();
      helpers?.createCardElement({ type: "picture-entity", entity: "camera.none" });
    }
    return customElements.whenDefined("ha-camera-stream");
  })();
  // The next camera tries again.
  stream.catch(() => (stream = undefined));
  return stream;
};

// Playback goes on this close to the end of the stream after a pause.
const EDGE_S = 3;

interface StreamStatus {
  connecting: boolean;
  // HA connects again after `home_assistant`. After `stream_failed`, its player shows the reason.
  disconnected?: "home_assistant" | "stream_failed";
}

// HA's players only take `muted`. The volume is set on their video directly.
const videoIn = (root: ParentNode | null | undefined): HTMLVideoElement | undefined => {
  if (!root) return undefined;
  for (const el of root.querySelectorAll("*")) {
    if (el instanceof HTMLVideoElement) return el;
    const found = videoIn(el.shadowRoot);
    if (found) return found;
  }
  return undefined;
};

// HA's player shows an error instead of the picture, or no longer does.
export class StreamFailedEvent extends Event {
  constructor(readonly failed: boolean) {
    super("stream-failed");
  }
}

// The live stream through HA's own player, with a still until that is ready.
export class VitrineCameraLive extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: {},
    muted: { attribute: false },
    volume: { attribute: false },
    paused: { attribute: false },
    ready: { state: true },
  };

  declare hass?: HomeAssistant;
  declare entity?: string;
  declare muted: boolean;
  declare volume: number;
  // Holds the current picture.
  declare paused: boolean;
  declare ready: boolean;
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.ready = !!customElements.get("ha-camera-stream");
    this.muted = true;
    this.volume = 1;
    this.paused = false;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.ready)
      void loadStream().then(
        () => (this.ready = true),
        () => undefined,
      );
    // The players make a new video when they reconnect.
    this.timer = setInterval(this.apply, 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  protected updated(changed: PropertyValues<this>): void {
    this.apply();
    if (changed.get("paused")) this.resume();
  }

  private resume(): void {
    const video = videoIn(this.renderRoot);
    if (!video) return;
    const { seekable } = video;
    const edge = seekable.length > 0 ? seekable.end(seekable.length - 1) : NaN;
    if (Number.isFinite(edge)) video.currentTime = Math.max(video.currentTime, edge - EDGE_S);
    void playVideo(this, video);
  }

  private onStatus = (e: CustomEvent<StreamStatus>): void => {
    const { connecting, disconnected } = e.detail;
    this.dispatchEvent(new WaitingEvent(connecting || disconnected === "home_assistant"));
    this.dispatchEvent(new StreamFailedEvent(disconnected === "stream_failed"));
  };

  private apply = (): void => {
    const video = videoIn(this.renderRoot);
    if (!video) return;
    if (video.volume !== this.volume) video.volume = this.volume;
    if (this.paused && !video.paused) video.pause();
    // HA's players don't retry when the browser blocks the sound.
    else if (!this.paused && video.paused && video.readyState >= video.HAVE_CURRENT_DATA)
      void playVideo(this, video);
  };

  protected render() {
    const hass = this.hass;
    const entity = this.entity;
    if (!hass || !entity) return nothing;
    if (!this.ready)
      return html`<vitrine-camera-still .hass=${hass} .entity=${entity}></vitrine-camera-still>`;
    return html`<ha-camera-stream
      .muted=${this.muted}
      .hass=${hass}
      .stateObj=${hass.states[entity]}
      .fitMode=${"contain"}
      @camera-stream-status-changed=${this.onStatus}
    ></ha-camera-stream>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    vitrine-camera-still,
    ha-camera-stream {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `;
}

if (!customElements.get("vitrine-camera-live"))
  customElements.define("vitrine-camera-live", VitrineCameraLive);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-camera-live": VitrineCameraLive;
  }
}
