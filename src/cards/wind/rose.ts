import { css, nothing, svg } from "lit";
import { SECTORS, type Rose } from "./wind";

export const SIZE = 200;
const C = SIZE / 2;
const RING = 90;
const INNER = 7;
const CALM = 14;
const ARC = 360 / SECTORS / 2;
const GAP_DEG = 3;

const xy = (deg: number, r: number): [string, string] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)];
};

const point = (deg: number, r: number) => xy(deg, r).join(" ");

const segment = (from: number, to: number, r0: number, r1: number) =>
  `M${point(from, r0)} L${point(from, r1)} A${r1} ${r1} 0 0 1 ${point(to, r1)} L${point(to, r0)} A${r0} ${r0} 0 0 0 ${point(from, r0)} Z`;

const BAND_GAP = 0.8;
// Thinner bands merge into the next one, so no slivers are drawn.
const MIN_BAND = 1.5;
const GRID = [1 / 3, 2 / 3];

// Light wind fades toward the band base, the strongest band is the full color.
export const bandColor = (band: number, bands: number) =>
  `color-mix(in srgb, var(--vitrine-wind-color) ${Math.round(40 + (60 * band) / Math.max(1, bands - 1))}%, var(--vitrine-wind-band-base))`;

export const rose = (opts: {
  data?: Rose;
  current?: number;
  image?: string;
  imageRotation: number;
  labels: string[];
  // The share of each grid ring, as text.
  formatShare: (share: number) => string;
}) => {
  const { data: r, current, image, imageRotation, labels, formatShare } = opts;
  // Calm has no direction. It fills the center, the petals start at its edge.
  const hub = INNER + (r?.calm ?? 0) * CALM;
  const outer = RING - 6;
  // The radius grows with the square root of the share, so the area of a petal matches its share.
  const radius = (share: number) =>
    hub + Math.sqrt(r && r.max > 0 ? share / r.max : 0) * (outer - hub);
  const petals = r?.shares.flatMap((bands, i) => {
    const mid = (i * 360) / SECTORS;
    const half = 180 / SECTORS - GAP_DEG / 2;
    const last = bands.reduce((at, share, b) => (share > 0 ? b : at), -1);
    let start = hub;
    let total = 0;
    return bands.map((share, b) => {
      if (!share) return nothing;
      total += share;
      const end = radius(total);
      if (end - start < MIN_BAND) return nothing;
      const path = segment(mid - half, mid + half, start, b < last ? end - BAND_GAP : end);
      start = end;
      return svg`<path class="petal" d=${path} style=${`fill: ${bandColor(b, bands.length)}`}></path>`;
    });
  });
  const grid = GRID.map(
    (f) => svg`<circle class="grid" cx=${C} cy=${C} r=${hub + f * (outer - hub)}></circle>`,
  );
  // In the middle of the emptiest sector. A ring at radius fraction f stands for f squared of the largest share.
  const totals = r?.shares.map((bands) => bands.reduce((a, b) => a + b, 0)) ?? [];
  const free = (totals.indexOf(Math.min(...totals)) * 360) / SECTORS;
  const ringLabels =
    r && r.max > 0
      ? GRID.map((f) => {
          const [x, y] = xy(free, hub + f * (outer - hub));
          return svg`<text class="share" x=${x} y=${y}>${formatShare(f * f * r.max)}</text>`;
        })
      : nothing;
  const ticks = Array.from({ length: SECTORS }, (_, i) => {
    const deg = (i * 360) / SECTORS;
    const long = deg % 90 === 0 ? 6 : deg % 45 === 0 ? 4 : 2.5;
    return svg`<path class="tick" d=${`M${point(deg, RING)} L${point(deg, RING - long)}`}></path>`;
  });
  return svg`
    <defs>
      <clipPath id="disc"><circle cx=${C} cy=${C} r=${RING}></circle></clipPath>
      <radialGradient id="fade">
        <stop offset="70%" stop-color="white"></stop>
        <stop offset="100%" stop-color="white" stop-opacity="0.6"></stop>
      </radialGradient>
      <mask id="edge"><circle cx=${C} cy=${C} r=${RING} fill="url(#fade)"></circle></mask>
    </defs>
    ${image ? nothing : svg`<circle class="disc" cx=${C} cy=${C} r=${RING}></circle>`}
    ${
      image
        ? svg`<g clip-path="url(#disc)" mask="url(#edge)">
          <image class="house" href=${image} x=${C - RING} y=${C - RING} width=${RING * 2} height=${RING * 2}
            preserveAspectRatio="xMidYMid slice" transform=${`rotate(${imageRotation} ${C} ${C})`}></image>
        </g>
        <circle class="scrim" cx=${C} cy=${C} r=${RING}></circle>`
        : nothing
    }
    <circle class="ring" cx=${C} cy=${C} r=${RING}></circle>
    ${grid} ${ticks}
    ${r && r.calm > 0 ? svg`<circle class="calm" cx=${C} cy=${C} r=${hub}></circle>` : nothing}
    <g class=${image ? "petals on-image" : "petals"}>${petals}</g>
    ${ringLabels}
    ${[0, 90, 180, 270].map((deg, i) => {
      const [x, y] = xy(deg, RING + 5);
      return svg`<text class="label" x=${x} y=${y}>${labels[i]}</text>`;
    })}
    ${
      current === undefined
        ? nothing
        : svg`<path class="marker" d=${`M${point(current - ARC, RING - 3)} A${RING - 3} ${RING - 3} 0 0 1 ${point(current + ARC, RING - 3)}`}></path>`
    }
  `;
};

export const roseStyles = css`
  .disc {
    fill: var(--vitrine-divider);
    fill-opacity: 0.4;
  }
  .house {
    filter: var(--vitrine-wind-image-filter, grayscale(0.5));
  }
  .scrim {
    fill: var(--card-background-color, white);
    fill-opacity: var(--vitrine-wind-scrim, 0.25);
  }
  .ring {
    fill: none;
    stroke: var(--vitrine-text-secondary);
    stroke-opacity: 0.5;
    stroke-width: 1;
  }
  .tick {
    stroke: var(--vitrine-text-secondary);
    stroke-width: 1;
  }
  .calm {
    fill: none;
    stroke: var(--vitrine-text-secondary);
    stroke-width: 1;
  }
  .petals.on-image {
    --vitrine-wind-band-base: white;
  }
  .grid {
    fill: none;
    stroke: var(--vitrine-text-secondary);
    stroke-opacity: 0.35;
    stroke-width: 0.6;
  }
  .label {
    font-size: 9px;
    font-weight: var(--vitrine-weight-medium);
    fill: var(--vitrine-text-secondary);
    text-anchor: middle;
    dominant-baseline: central;
  }
  .share {
    font-size: 7px;
    fill: var(--vitrine-text-secondary);
    text-anchor: middle;
    dominant-baseline: central;
    paint-order: stroke;
    stroke: var(--card-background-color, white);
    stroke-width: 2px;
  }
  .marker {
    fill: none;
    stroke: var(--vitrine-text);
    stroke-width: 3;
    stroke-linecap: round;
  }
`;
