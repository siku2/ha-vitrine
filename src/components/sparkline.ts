import { LitElement, css, html, nothing, svg } from "lit";
import { type CssColor, cssVar } from "~/design/color";
import { type Step, levelStyles, stepAt, stepColor } from "~/design/level";
import { tokens } from "~/design/tokens";
import type { Sample } from "~/ha/history";

const SPARK_W = 500;
const SPARK_H = 100;

// Room for the stroke at the top.
const TOP = 4;
// Share of the height that blends between two step colors.
const BLEND = 0.03;

type Point = [number, number];

export const SPARK_FILLS = ["bands", "glow", "vertical"] as const;

// `bands` colors the area under the line by height. `glow` does the same and fades downwards.
// `vertical` colors each point in time by the line's value there.
export type SparkFill = (typeof SPARK_FILLS)[number];

interface Spark {
  samples: Sample[];
  steps: Step[];
  color: CssColor;
  reference: number | null;
  fill: SparkFill;
}

const fmt = (n: number): string => n.toFixed(1);

// The tangent at each point of a monotone cubic spline, as in d3's curveMonotoneX.
const tangents = (pts: Point[]): number[] => {
  const n = pts.length;
  const slope = (i: number) => (pts[i + 1]![1] - pts[i]![1]) / (pts[i + 1]![0] - pts[i]![0] || 1);
  const out = Array.from({ length: n }, () => 0);
  for (let i = 1; i < n - 1; i++) {
    const h0 = pts[i]![0] - pts[i - 1]![0];
    const h1 = pts[i + 1]![0] - pts[i]![0];
    const m0 = slope(i - 1);
    const m1 = slope(i);
    const p = (m0 * h1 + m1 * h0) / (h0 + h1 || 1);
    out[i] =
      (Math.sign(m0) + Math.sign(m1)) * Math.min(Math.abs(m0), Math.abs(m1), 0.5 * Math.abs(p)) ||
      0;
  }
  if (n > 1) {
    out[0] = (3 * slope(0) - out[1]!) / 2;
    out[n - 1] = (3 * slope(n - 2) - out[n - 2]!) / 2;
  }
  return out;
};

const linePath = (pts: Point[]): string => {
  if (pts.length === 1) return `M0,${fmt(pts[0]![1])} H${SPARK_W}`;
  const t = tangents(pts);
  let d = `M${fmt(pts[0]![0])},${fmt(pts[0]![1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]!;
    const [x1, y1] = pts[i + 1]!;
    const dx = (x1 - x0) / 3;
    d += ` C${fmt(x0 + dx)},${fmt(y0 + t[i]! * dx)} ${fmt(x1 - dx)},${fmt(y1 - t[i + 1]! * dx)} ${fmt(x1)},${fmt(y1)}`;
  }
  return d;
};

interface Stop {
  offset: number;
  color: CssColor;
}

const colorAt = (steps: Step[], color: CssColor, v: number): CssColor => {
  const s = stepAt(steps, v);
  return (s && stepColor(s)) ?? color;
};

// Stops for a vertical gradient where each step colors its band of values.
const valueStops = (steps: Step[], color: CssColor, y: (v: number) => number): Stop[] => {
  const off = (v: number) => Math.min(1, Math.max(0, y(v) / SPARK_H));
  const bands = [{ lo: -Infinity, color }];
  for (const s of steps) bands.push({ lo: s.value, color: stepColor(s) ?? color });
  const stops: Stop[] = [];
  bands.forEach((b, i) => {
    const hi = bands[i + 1]?.lo ?? Infinity;
    // Offsets grow downwards, so the band's top is its upper value.
    let top = off(hi);
    let bottom = off(b.lo);
    if (bottom <= top) return;
    if (top > 0) top += BLEND / 2;
    if (bottom < 1) bottom -= BLEND / 2;
    if (bottom < top) top = bottom = (top + bottom) / 2;
    stops.push({ offset: top, color: b.color }, { offset: bottom, color: b.color });
  });
  return stops.sort((a, b) => a.offset - b.offset);
};

// Stops for a horizontal gradient that switches color where the line crosses a step.
const timeStops = (pts: Point[], values: number[], steps: Step[], color: CssColor): Stop[] => {
  const stops: Stop[] = [{ offset: 0, color: colorAt(steps, color, values[0]!) }];
  for (let i = 0; i < pts.length - 1; i++) {
    const v0 = values[i]!;
    const v1 = values[i + 1]!;
    const crossed = steps
      .map((s) => s.value)
      .filter((b) => b > Math.min(v0, v1) && b <= Math.max(v0, v1))
      .map((b) => (b - v0) / (v1 - v0))
      .filter((f) => f > 0 && f <= 1)
      .sort((a, b) => a - b);
    for (const f of crossed) {
      const offset = (pts[i]![0] + (pts[i + 1]![0] - pts[i]![0]) * f) / SPARK_W;
      const before = colorAt(steps, color, v0 + (v1 - v0) * (f - 1e-6));
      const after = colorAt(steps, color, v0 + (v1 - v0) * (f + 1e-6));
      if (before !== after) stops.push({ offset, color: before }, { offset, color: after });
    }
  }
  stops.push({ offset: 1, color: colorAt(steps, color, values.at(-1)!) });
  return stops;
};

const gradient = (id: string, stops: Stop[], [x2, y2]: Point) => svg`
  <linearGradient id=${id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2=${x2} y2=${y2}>
    ${stops.map((s) => svg`<stop offset=${s.offset} style="stop-color: ${s.color}"></stop>`)}
  </linearGradient>
`;

const hline = (cls: string, y: number, stroke?: CssColor) =>
  svg`<line
    class=${cls}
    x1="0"
    x2=${SPARK_W}
    y1=${fmt(y)}
    y2=${fmt(y)}
    style=${stroke ? `stroke: ${stroke}` : ""}
  ></line>`;

const contents = ({ samples, steps, color, reference, fill }: Spark) => {
  if (samples.length === 0) return nothing;
  const values = samples.map(([, v]) => v);
  const range = reference != null ? [...values, reference] : values;
  let lo = Math.min(...range);
  let hi = Math.max(...range);
  const pad = (hi - lo) * 0.1 || Math.abs(hi) * 0.05 || 1;
  lo -= pad;
  hi += pad;
  const from = samples[0]![0];
  const span = samples.at(-1)![0] - from;
  const x = (t: number) => (span > 0 ? ((t - from) / span) * SPARK_W : 0);
  const y = (v: number) => TOP + (1 - (v - lo) / (hi - lo)) * (SPARK_H - TOP);
  const pts = samples.map(([t, v]): Point => [x(t), y(v)]);
  const line = linePath(pts);
  const area = `${line} L${SPARK_W},${SPARK_H} L0,${SPARK_H} Z`;

  const colored = steps.length > 0;
  const stroke = colored ? "url(#spark-value)" : color;
  const areaFill = colored && fill === "vertical" ? "url(#spark-time)" : stroke;
  const top = Math.min(...pts.map(([, py]) => py));
  const guides = fill === "glow" ? steps.filter((s) => s.value > lo && s.value < hi) : [];
  const time = colored && fill === "vertical" ? timeStops(pts, values, steps, color) : undefined;
  return svg`
    <defs>
      ${colored ? gradient("spark-value", valueStops(steps, color, y), [0, SPARK_H]) : nothing}
      ${time ? gradient("spark-time", time, [SPARK_W, 0]) : nothing}
      ${
        fill === "glow"
          ? svg`
            <linearGradient id="spark-fade" gradientUnits="userSpaceOnUse" x1="0" y1=${fmt(top)} x2="0" y2=${SPARK_H}>
              <stop offset="0" stop-color="white"></stop>
              <stop offset="1" stop-color="white" stop-opacity="0"></stop>
            </linearGradient>
            <mask id="spark-mask" maskUnits="userSpaceOnUse" x="0" y="0" width=${SPARK_W} height=${SPARK_H}>
              <rect width=${SPARK_W} height=${SPARK_H} fill="url(#spark-fade)"></rect>
            </mask>`
          : nothing
      }
    </defs>
    <path
      class="spark-area ${fill}"
      d=${area}
      mask=${fill === "glow" ? "url(#spark-mask)" : "none"}
      style="fill: ${areaFill}"
    ></path>
    ${guides.map((s) => hline("spark-guide", y(s.value), stepColor(s) ?? color))}
    ${reference != null ? hline("spark-ref", y(reference)) : nothing}
    <path class="spark-line" d=${line} style="stroke: ${stroke}"></path>
  `;
};

// A smooth line chart that fills its box. Colors follow `steps`, which must be sorted ascending.
// Values below the first step and lines without steps use `--vitrine-spark-color`.
export class VitrineSparkline extends LitElement {
  static properties = {
    samples: { attribute: false },
    steps: { attribute: false },
    reference: { attribute: false },
    fill: {},
  };

  // Sorted by time. The line spans the full width from the first to the last sample.
  declare samples: Sample[];
  declare steps: Step[];
  // Drawn as a dashed line.
  declare reference: number | null;
  declare fill: SparkFill;

  constructor() {
    super();
    this.samples = [];
    this.steps = [];
    this.reference = null;
    this.fill = "glow";
  }

  static styles = [
    tokens,
    levelStyles,
    css`
      :host {
        display: block;
        position: relative;
        --vitrine-spark-color: var(--accent-color, #ff9800);
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .spark-area {
        opacity: var(--vitrine-spark-fill-opacity, 0.15);
      }
      .spark-area.glow {
        opacity: var(--vitrine-spark-glow-opacity, 0.35);
      }
      .spark-line,
      .spark-ref,
      .spark-guide {
        fill: none;
        vector-effect: non-scaling-stroke;
      }
      .spark-line {
        stroke-width: var(--vitrine-spark-width, 2.5px);
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .spark-ref {
        stroke: var(--vitrine-text-secondary);
        stroke-width: 1.5px;
        stroke-dasharray: 4 4;
        opacity: 0.8;
      }
      .spark-guide {
        stroke-width: 1px;
        stroke-dasharray: 2 4;
        opacity: 0.7;
      }
    `,
  ];

  protected render() {
    return html`
      <svg viewBox="0 0 ${SPARK_W} ${SPARK_H}" preserveAspectRatio="none" aria-hidden="true">
        ${contents({
          samples: this.samples,
          steps: this.steps,
          color: cssVar("--vitrine-spark-color"),
          reference: this.reference,
          fill: this.fill,
        })}
      </svg>
    `;
  }
}

if (!customElements.get("vitrine-sparkline"))
  customElements.define("vitrine-sparkline", VitrineSparkline);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-sparkline": VitrineSparkline;
  }
}
