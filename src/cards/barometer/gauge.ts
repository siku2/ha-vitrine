import { css, nothing, svg } from "lit";
import { polar } from "~/components/ring";
import { cssVar } from "~/design/color";
import { type Step, stepColor } from "~/design/level";

export const GAUGE_W = 200;
export const GAUGE_H = 112;

const G = { cx: GAUGE_W / 2, cy: 100, r: 84 };
// Labels keep this gap to the inner end of the major ticks.
const LABEL_GAP = 3;
// Rough size of a label character in SVG units, for the 10 unit font.
const CHAR_W = 6;
const CHAR_H = 7;
const TRACK = cssVar("--vitrine-baro-track");

export interface Scale {
  min: number;
  max: number;
  // Labeled ticks. Unlabeled ticks sit halfway between them.
  step: number;
}

// A label step that gives about five labels.
export const niceStep = (range: number): number => {
  const raw = range / 5;
  const power = 10 ** Math.floor(Math.log10(raw));
  const nice = [1, 2, 2.5, 5, 10].find((f) => f * power >= raw) ?? 10;
  return nice * power;
};

// The ends rounded outwards to the unlabeled ticks.
export const niceScale = (min: number, max: number): Scale => {
  const step = niceStep(max - min);
  const half = step / 2;
  return { min: Math.floor(min / half) * half, max: Math.ceil(max / half) * half, step };
};

const isMultiple = (v: number, step: number): boolean =>
  Math.abs(v / step - Math.round(v / step)) < 1e-6;

// From 180 degrees on the left over the top to 360 degrees on the right.
const angle = (s: Scale, v: number): number =>
  180 + ((Math.min(Math.max(v, s.min), s.max) - s.min) / (s.max - s.min)) * 180;

const arc = (a0: number, a1: number, r = G.r): string => {
  const [x0, y0] = polar(G, a0, r);
  const [x1, y1] = polar(G, a1, r);
  return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`;
};

// The colored part of each step, cut to the scale.
const bands = (s: Scale, steps: readonly Step[]) =>
  steps.flatMap((step, i) => {
    const color = stepColor(step);
    const from = Math.max(step.from, s.min);
    const to = Math.min(steps[i + 1]?.from ?? s.max, s.max);
    if (!color || to <= from) return [];
    return [
      svg`<path class="band" d=${arc(angle(s, from), angle(s, to))} style="stroke: ${color}"></path>`,
    ];
  });

// Inside the major ticks. Wide labels near the sides move further in, so they don't touch them.
const labelAt = (a: number, text: string) => {
  const rad = (a * Math.PI) / 180;
  const reach =
    (Math.abs(Math.cos(rad)) * text.length * CHAR_W) / 2 + (Math.abs(Math.sin(rad)) * CHAR_H) / 2;
  return polar(G, a, G.r - 18 - LABEL_GAP - reach);
};

const ticks = (s: Scale, format: (v: number) => string) => {
  const half = s.step / 2;
  const first = Math.ceil(s.min / half - 1e-6);
  const count = Math.floor(s.max / half + 1e-6) - first;
  return Array.from({ length: count + 1 }, (_, i) => {
    const v = (first + i) * half;
    const a = angle(s, v);
    const major = isMultiple(v, s.step);
    const [x0, y0] = polar(G, a, G.r - 12);
    const [x1, y1] = polar(G, a, G.r - (major ? 18 : 15));
    const text = format(v);
    const label = major && v > s.min && v < s.max ? labelAt(a, text) : null;
    return svg`
      <line class="tick" x1=${x0} y1=${y0} x2=${x1} y2=${y1}></line>
      ${label ? svg`<text class="label" x=${label[0]} y=${label[1]}>${text}</text>` : nothing}
    `;
  });
};

const hand = (s: Scale, v: number, cls: string, length: number) => {
  const [x, y] = polar(G, angle(s, v), length);
  return svg`<line class=${cls} x1=${G.cx} y1=${G.cy} x2=${x} y2=${y}></line>`;
};

export interface GaugeOptions {
  scale: Scale;
  steps: readonly Step[];
  value: number | null;
  // Drawn as a faint hand, like the reference hand of a barometer.
  past: number | null;
  format: (v: number) => string;
}

export const gauge = ({ scale, steps, value, past, format }: GaugeOptions) => svg`
  <path class="track" d=${arc(180, 360)} style="stroke: ${TRACK}"></path>
  ${bands(scale, steps)}
  ${ticks(scale, format)}
  ${past !== null && value !== null ? hand(scale, past, "past", G.r - 14) : nothing}
  ${value !== null ? hand(scale, value, "needle", G.r - 4) : nothing}
  <circle class="hub" cx=${G.cx} cy=${G.cy} r="5"></circle>
`;

export const gaugeStyles = css`
  :host {
    --vitrine-baro-track: var(--vitrine-divider);
  }
  .track,
  .band {
    fill: none;
    stroke-width: 8;
  }
  .tick {
    stroke: var(--vitrine-text-secondary);
    stroke-width: 1;
    opacity: 0.6;
  }
  .label {
    fill: var(--vitrine-text-secondary);
    font-size: 10px;
    text-anchor: middle;
    dominant-baseline: middle;
  }
  .needle,
  .past {
    stroke-linecap: round;
  }
  .needle {
    stroke: var(--vitrine-text);
    stroke-width: 3;
  }
  .past {
    stroke: var(--vitrine-text-secondary);
    stroke-width: 2;
    stroke-dasharray: 3 3;
    opacity: 0.7;
  }
  .hub {
    fill: var(--vitrine-text);
  }
`;
