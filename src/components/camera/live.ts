import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { playVideo } from "./audio";
import { WaitingEvent } from "./playback";

// How often the dashboard picture updates, like HA's own camera cards.
const STILL_MS = 10_000;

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
  return stream;
};

// `taken` makes the browser load the picture again.
const pictureUrl = (hass: HomeAssistant, entity: string, taken: number): string | undefined => {
  const picture = hass.states[entity]?.attributes.entity_picture;
  return typeof picture === "string" ? hass.hassUrl(`${picture}&time=${taken}`) : undefined;
};

const styles = css`
  :host {
    display: block;
  }
  img,
  ha-camera-stream {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

// The camera's picture, taken again every few seconds.
export class CameraStill extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: { attribute: false },
    taken: { state: true },
  };

  declare hass?: HomeAssistant;
  declare entity?: string;
  declare taken: number;

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.taken = Temporal.Now.instant().epochMilliseconds;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => {
      if (document.visibilityState === "visible")
        this.taken = Temporal.Now.instant().epochMilliseconds;
    }, STILL_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  protected render() {
    const url =
      this.hass && this.entity ? pictureUrl(this.hass, this.entity, this.taken) : undefined;
    return url ? html`<img src=${url} alt="" />` : nothing;
  }

  static styles = styles;
}

// The HTMLMediaElement HAVE_CURRENT_DATA ready state.
const HAVE_CURRENT_DATA = 2;
// Playback goes on this close to the end of the stream after a pause.
const EDGE_S = 3;

interface StreamStatus {
  connecting: boolean;
  disconnected?: boolean;
  unavailable?: boolean;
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

// The live stream through HA's own player, with a still until that is ready.
export class CameraLive extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: { attribute: false },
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
    if (!this.ready) void loadStream().then(() => (this.ready = true));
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
    const { connecting, disconnected, unavailable } = e.detail;
    this.dispatchEvent(new WaitingEvent((connecting || !!disconnected) && !unavailable));
  };

  private apply = (): void => {
    const video = videoIn(this.renderRoot);
    if (!video) return;
    if (video.volume !== this.volume) video.volume = this.volume;
    if (this.paused && !video.paused) video.pause();
    // HA's players don't retry when the browser blocks the sound.
    else if (!this.paused && video.paused && video.readyState >= HAVE_CURRENT_DATA)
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
      allow-exoplayer
      .hass=${hass}
      .stateObj=${hass.states[entity]}
      .fitMode=${"contain"}
      @camera-stream-status-changed=${this.onStatus}
    ></ha-camera-stream>`;
  }

  static styles = styles;
}

if (!customElements.get("vitrine-camera-still"))
  customElements.define("vitrine-camera-still", CameraStill);
if (!customElements.get("vitrine-camera-live"))
  customElements.define("vitrine-camera-live", CameraLive);
