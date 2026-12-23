import { LitElement, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { learnRatio } from "./ratio";

// How often the picture updates, like HA's own camera cards.
const REFRESH_MS = 10_000;

interface Shot {
  time: number;
  width: number;
  height: number;
}

// The camera's picture, taken again every few seconds while it's in view.
export class VitrineCameraStill extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: {},
    shot: { state: true },
  };

  declare hass?: HomeAssistant;
  declare entity?: string;
  declare shot?: Shot;

  private timer?: ReturnType<typeof setInterval>;
  private inView = false;
  // Reports once at the start too.
  private observer = new IntersectionObserver(([entry]) => {
    this.inView = entry?.isIntersecting ?? false;
    const age = Temporal.Now.instant().epochMilliseconds - (this.shot?.time ?? 0);
    if (age > REFRESH_MS) this.take();
  });

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => this.take(), REFRESH_MS);
    this.observer.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    this.observer.disconnect();
  }

  // Asks for the size on the screen. Without one, HA sends the camera's full resolution.
  private take(): void {
    if (!this.inView || document.hidden) return;
    this.shot = {
      time: Temporal.Now.instant().epochMilliseconds,
      width: Math.ceil(this.clientWidth * devicePixelRatio),
      height: Math.ceil(this.clientHeight * devicePixelRatio),
    };
  }

  private onLoad = (e: Event): void => {
    const { naturalWidth, naturalHeight } = e.target as HTMLImageElement;
    if (this.entity) learnRatio(this, this.entity, naturalWidth / naturalHeight);
  };

  protected render() {
    const { hass, entity, shot } = this;
    const picture = entity && hass?.states[entity]?.attributes.entity_picture;
    if (!hass || !shot || typeof picture !== "string") return nothing;
    const { time, width, height } = shot;
    const url = hass.hassUrl(`${picture}&time=${time}&width=${width}&height=${height}`);
    return html`<img src=${url} alt="" @load=${this.onLoad} />`;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }
    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `;
}

if (!customElements.get("vitrine-camera-still"))
  customElements.define("vitrine-camera-still", VitrineCameraStill);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-camera-still": VitrineCameraStill;
  }
}
