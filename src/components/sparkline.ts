import { css, nothing, svg } from "lit";
import type { CssColor } from "../design/color";
import { type Step, stepColor } from "../design/level";
import type { Sample } from "../ha/history";

export const SPARK_W = 500;
export const SPARK_H = 100;

// Room for the stroke at the top.
const TOP = 4;
// Share of the height that blends between two step colors.
const BLEND = 0.03;

type Point = [number, number];

export interface Spark {
  // Sorted by time. The line spans the full width from the first to the last sample.
  samples: Sample[];
  // Sorted ascending. Values below the first step use `color`.
  steps: Step[];
  color: CssColor;
  reference?: number | null;
}

const fmt = (n: number): string => n.toFixed(1);

// The tangent at each point of a monotone cubic spline, as in d3's curveMonotoneX.
const tangents = (pts: Point[]): number[] => {
  const n = pts.length;
  const slope = (i: number) => (pts[i + 1]![1] - pts[i]![1]) / (pts[i + 1]![0] - pts[i]![0] || 1);
  const out = new Array<number>(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    const h0 = pts[i]![0] - pts[i - 1]![0];
    const h1 = pts[i + 1]![0] - pts[i]![0];
    const m0 = slope(i - 1);
    const m1 = slope(i);
    const p = (m0 * h1 + m1 * h0) / (h0 + h1 || 1);
    out[i] = (Math.sign(m0) + Math.sign(m1)) * Math.min(Math.abs(m0), Math.abs(m1), 0.5 * Math.abs(p)) || 0;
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

// Stops for a vertical gradient where each step colors its band of values.
const gradientStops = (steps: Step[], color: CssColor, y: (v: number) => number) => {
  const off = (v: number) => Math.min(1, Math.max(0, y(v) / SPARK_H));
  const bands = [{ lo: -Infinity, color }];
  for (const s of steps) bands.push({ lo: s.value, color: stepColor(s) ?? color });
  const stops: { offset: number; color: CssColor }[] = [];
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

// The contents of an SVG with a `0 0 SPARK_W SPARK_H` viewBox and `preserveAspectRatio="none"`.
export const sparkline = ({ samples, steps, color, reference }: Spark) => {
  if (samples.length === 0) return nothing;
  const values = samples.map(([, v]) => v);
  if (reference != null) values.push(reference);
  let lo = Math.min(...values);
  let hi = Math.max(...values);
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
  const stops = steps.length > 0 ? gradientStops(steps, color, y) : [];
  const paint = stops.length > 0 ? "url(#spark-paint)" : color;
  return svg`
    ${
      stops.length > 0
        ? svg`<defs>
            <linearGradient id="spark-paint" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2=${SPARK_H}>
              ${stops.map((s) => svg`<stop offset=${s.offset} style="stop-color: ${s.color}"></stop>`)}
            </linearGradient>
          </defs>`
        : nothing
    }
    <path class="spark-area" d=${area} style="fill: ${paint}"></path>
    ${
      reference != null
        ? svg`<line class="spark-ref" x1="0" x2=${SPARK_W} y1=${fmt(y(reference))} y2=${fmt(y(reference))}></line>`
        : nothing
    }
    <path class="spark-line" d=${line} style="stroke: ${paint}"></path>
  `;
};

export const sparklineStyles = css`
  .spark-area {
    opacity: var(--vitrine-spark-fill-opacity, 0.15);
  }
  .spark-line,
  .spark-ref {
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
`;
