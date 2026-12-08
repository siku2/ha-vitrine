import { css, svg } from "lit";
import type { CssColor } from "~/design/color";
import type { FlowPath } from "./curve";

const DOT_SPEED = 50;
const DOT_RADIUS = 2.5;
const EDGE_FADE = 8;
const MAX_DT = 0.1;

// 1 kW releases one dot every 50 units of path.
const dotSpacing = (watts: number): number => Math.min(300, Math.max(20, 50000 / Math.abs(watts)));

const REVERSE_TAU = 0.15;

// Dots enter at the source end and move along the line at constant speed.
// Power only controls how often new dots enter, so changes never move existing dots.
// When the direction flips, all dots on the line slow down and turn around together.
export class FlowDots {
  dots: number[] = [];
  private velocity = 0;
  private sinceLast = Infinity;

  get settled(): boolean {
    return this.dots.length === 0;
  }

  // Fills the whole line, so a flow that is already running doesn't start empty.
  fill(power: number, length: number): void {
    const spacing = dotSpacing(power);
    this.dots = [];
    for (let p = 0; p < length; p += spacing) this.dots.push(p);
    this.velocity = Math.sign(power) * DOT_SPEED;
    this.sinceLast = 0;
  }

  // Positive power flows in path direction. Pass 0 to stop new dots and let the rest drain.
  step(dt: number, power: number, length: number): void {
    const t = Math.min(dt, MAX_DT);
    const dir = Math.sign(power);
    if (dir !== 0) {
      const target = dir * DOT_SPEED;
      this.velocity += (target - this.velocity) * (1 - Math.exp(-t / REVERSE_TAU));
      if (Math.abs(target - this.velocity) < 0.5) this.velocity = target;
    }
    const move = this.velocity * t;
    this.dots = this.dots.map((p) => p + move).filter((p) => p >= 0 && p <= length);

    if (dir === 0) {
      this.sinceLast = Infinity;
      return;
    }
    const advance = Math.max(0, move * dir);
    if (advance === 0) return;
    const spacing = dotSpacing(power);
    this.sinceLast += advance;
    if (this.sinceLast > spacing + advance) this.sinceLast = spacing;
    while (this.sinceLast >= spacing) {
      this.sinceLast -= spacing;
      this.dots.push(dir > 0 ? this.sinceLast : length - this.sinceLast);
    }
  }
}

export const flowLine = (curve: FlowPath, opacity: number) =>
  svg`<path class="flow-line" d=${curve.path} opacity=${opacity}></path>`;

export const flowLineStyles = css`
  .flow-line {
    fill: none;
    stroke: var(--vitrine-divider);
    stroke-width: 1.5;
  }
`;

export interface DotLayer {
  path: FlowPath;
  flow: FlowDots;
  color: CssColor;
  opacity: number;
}

// Draws the dots of all lines on one canvas. Moving dots then cost no style, layout or SVG work per frame.
// Canvas can't read CSS variables, so colors are resolved through a probe element and cached.
export class DotCanvas {
  private readonly canvas: HTMLCanvasElement;
  private readonly probe: HTMLElement;
  private readonly colors = new Map<CssColor, string>();
  private readonly viewWidth: number;
  private empty = true;
  private width = 0;
  private height = 0;
  private dpr = 1;

  constructor(canvas: HTMLCanvasElement, probe: HTMLElement, viewWidth: number) {
    this.canvas = canvas;
    this.probe = probe;
    this.viewWidth = viewWidth;
  }

  resize(width: number, height: number): void {
    this.width = width;
    this.height = height;
    this.dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.empty = false;
  }

  // Call when the theme may have changed.
  clearColors(): void {
    this.colors.clear();
  }

  draw(layers: DotLayer[]): void {
    // Moving the window to another screen can change the pixel ratio without a resize.
    if ((window.devicePixelRatio || 1) !== this.dpr) this.resize(this.width, this.height);
    const ctx = this.canvas.getContext("2d");
    if (!ctx) return;
    const hasDots = layers.some((l) => !l.flow.settled);
    if (!hasDots && this.empty) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.empty = !hasDots;
    const scale = this.canvas.width / this.viewWidth;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    for (const { path, flow, color, opacity } of layers) {
      if (flow.settled) continue;
      ctx.fillStyle = this.resolve(color);
      const length = path.length;
      for (const p of flow.dots) {
        const [x, y] = path.at(p);
        ctx.globalAlpha =
          opacity * Math.max(0, Math.min(1, p / EDGE_FADE, (length - p) / EDGE_FADE));
        ctx.beginPath();
        ctx.arc(x, y, DOT_RADIUS, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }

  private resolve(color: CssColor): string {
    let resolved = this.colors.get(color);
    if (resolved === undefined) {
      // An unparsable value leaves the previous one in place. Clearing first makes it fall back to the text color.
      this.probe.style.color = "";
      this.probe.style.color = color;
      resolved = getComputedStyle(this.probe).color;
      this.colors.set(color, resolved);
    }
    return resolved;
  }
}
