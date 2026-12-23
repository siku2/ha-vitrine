import { LitElement, css, html } from "lit";
import type { EpochMs } from "~/design/epoch";
import type { Detection } from "~/design/footage";
import { FrameLoop } from "~/design/motion";
import "~/testing/ha-frontend/frontend.js";
import { type Scene, draw, sizeOf } from "./scenes";

// The fake camera's video, drawn from the made-up scene.
class FakeCamera extends LitElement {
  static properties = {
    scene: { attribute: false },
    at: { attribute: false },
    detections: { attribute: false },
  };

  declare scene?: Scene;
  declare at: EpochMs | null;
  declare detections: readonly Detection[];

  private loop = new FrameLoop(this, () => {
    this.paint();
    return true;
  });

  constructor() {
    super();
    this.at = null;
    this.detections = [];
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.loop.start();
  }

  private paint(): void {
    const canvas = this.renderRoot.querySelector("canvas");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !this.scene) return;
    draw(
      ctx,
      canvas.width,
      canvas.height,
      this.scene,
      this.at ?? Temporal.Now.instant().epochMilliseconds,
      this.detections,
    );
  }

  protected render() {
    const [width, height] = sizeOf(this.scene);
    return html`<canvas width=${width} height=${height}></canvas>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `;
}

if (!customElements.get("vitrine-fake-camera"))
  customElements.define("vitrine-fake-camera", FakeCamera);
