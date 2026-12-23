import { LitElement, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { WAITING_EVENT } from "./footage";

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

const pictureUrl = (hass: HomeAssistant, entity: string): string | undefined => {
  const picture = hass.states[entity]?.attributes.entity_picture;
  return typeof picture === "string" ? hass.hassUrl(picture) : undefined;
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
    const url = this.hass && this.entity ? pictureUrl(this.hass, this.entity) : undefined;
    return url ? html`<img src="${url}&time=${this.taken}" alt="" />` : nothing;
  }

  static styles = styles;
}

// The live stream through HA's own player, with a still until it loads.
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

export class CameraLive extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: { attribute: false },
    muted: { attribute: false },
    volume: { attribute: false },
    ready: { state: true },
  };

  declare hass?: HomeAssistant;
  declare entity?: string;
  declare muted: boolean;
  declare volume: number;
  declare ready: boolean;
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.ready = !!customElements.get("ha-camera-stream");
    this.muted = true;
    this.volume = 1;
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.ready) void loadStream().then(() => (this.ready = true));
    // The players make a new video when they reconnect.
    this.timer = setInterval(this.applyVolume, 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  protected updated(): void {
    this.applyVolume();
  }

  private onStatus = (e: CustomEvent<{ connecting: boolean }>): void => {
    this.dispatchEvent(
      new CustomEvent(WAITING_EVENT, {
        detail: e.detail.connecting,
        bubbles: true,
        composed: true,
      }),
    );
  };

  private applyVolume = (): void => {
    const video = videoIn(this.renderRoot);
    if (video && video.volume !== this.volume) video.volume = this.volume;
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
