import { LitElement, css, html } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { type Crop, cropArea, cropRatio } from "~/design/crop";

const percent = (n: number): string => `${n * 100}%`;

// Shows a part of the picture in the slot, as large as fits. `ratio` is the aspect ratio of the
// whole picture. The size comes from the parent.
export class VitrineCrop extends LitElement {
  static properties = {
    crop: { attribute: false },
    ratio: { type: Number },
  };
  declare crop?: Crop;
  declare ratio: number;

  constructor() {
    super();
    this.ratio = 16 / 9;
  }

  protected render() {
    const { x, y, width, height } = cropArea(this.crop);
    const ratio = cropRatio(this.ratio, this.crop);
    const frame = { aspectRatio: String(ratio), width: `min(100cqw, 100cqh * ${ratio})` };
    const picture = {
      left: percent(-x / width),
      top: percent(-y / height),
      width: percent(1 / width),
      height: percent(1 / height),
    };
    return html`<div class="frame" style=${styleMap(frame)}>
      <div class="picture" style=${styleMap(picture)}><slot></slot></div>
    </div>`;
  }

  static styles = css`
    :host {
      container-type: size;
      display: grid;
      place-content: center;
      overflow: hidden;
      /* HA's players limit their height to the screen. A cropped picture can be larger. */
      --video-max-height: 100%;
    }
    .frame {
      position: relative;
      overflow: hidden;
    }
    .picture {
      position: absolute;
    }
    ::slotted(*) {
      position: absolute;
      inset: 0;
    }
  `;
}

if (!customElements.get("vitrine-crop")) customElements.define("vitrine-crop", VitrineCrop);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-crop": VitrineCrop;
  }
}
