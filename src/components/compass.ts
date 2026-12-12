import { css, nothing, svg } from "lit";

// The SVG is SIZE wide and high, with north up and the ring around its center.
export const SIZE = 200;
export const CENTER = SIZE / 2;
export const RING = 86;
// The cardinal letters are outside the ring, clear of anything drawn on it.
const LABELS = RING + 9;

const TICKS = 16;

// A letter fades out as something on the ring comes this close, in degrees, and is gone at HIDDEN.
const FADE = 11;
const HIDDEN = 8;

const gap = (a: number, b: number) => {
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
};

const labelOpacity = (deg: number, covered: readonly number[]) => {
  const d = Math.min(FADE, ...covered.map((c) => gap(deg, c)));
  return Math.max(0, (d - HIDDEN) / (FADE - HIDDEN));
};

// The SVG coordinates at a compass bearing and a distance from the center.
export const xy = (deg: number, r: number): [string, string] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [(CENTER + r * Math.cos(a)).toFixed(2), (CENTER + r * Math.sin(a)).toFixed(2)];
};

export const point = (deg: number, r: number) => xy(deg, r).join(" ");

// Places an HTML element over the compass, centered at a bearing and distance. Needs a `.compass` parent.
export const placeAt = (deg: number, r: number) => {
  const [x, y] = xy(deg, r);
  return `left: ${(Number(x) / SIZE) * 100}%; top: ${(Number(y) / SIZE) * 100}%`;
};

// The disc with an optional picture, the ring and its ticks. `layers` go on top, below the labels.
export const compass = (opts: {
  image?: string;
  // Degrees the image is turned clockwise from north up.
  imageRotation: number;
  // North, east, south and west.
  labels: readonly string[];
  // Bearings on the ring hidden by something on top, like the sun.
  covered?: readonly number[];
  layers: unknown;
}) => {
  const { image, imageRotation, labels, covered = [], layers } = opts;
  const ticks = Array.from({ length: TICKS }, (_, i) => {
    const deg = (i * 360) / TICKS;
    const long = deg % 90 === 0 ? 6 : deg % 45 === 0 ? 4 : 2.5;
    return svg`<path class="tick" d=${`M${point(deg, RING)} L${point(deg, RING - long)}`}></path>`;
  });
  return svg`
    <defs>
      <clipPath id="disc"><circle cx=${CENTER} cy=${CENTER} r=${RING}></circle></clipPath>
      <radialGradient id="fade">
        <stop offset="70%" stop-color="white"></stop>
        <stop offset="100%" stop-color="white" stop-opacity="0.6"></stop>
      </radialGradient>
      <mask id="edge"><circle cx=${CENTER} cy=${CENTER} r=${RING} fill="url(#fade)"></circle></mask>
    </defs>
    ${
      image
        ? svg`<g clip-path="url(#disc)" mask="url(#edge)">
          <image class="house" href=${image} x=${CENTER - RING} y=${CENTER - RING} width=${RING * 2} height=${RING * 2}
            preserveAspectRatio="xMidYMid slice" transform=${`rotate(${imageRotation} ${CENTER} ${CENTER})`}></image>
        </g>
        <circle class="scrim" cx=${CENTER} cy=${CENTER} r=${RING}></circle>`
        : svg`<circle class="disc" cx=${CENTER} cy=${CENTER} r=${RING}></circle>`
    }
    <circle class="ring" cx=${CENTER} cy=${CENTER} r=${RING}></circle>
    ${ticks}
    ${layers ?? nothing}
    ${[0, 90, 180, 270].map((deg, i) => {
      const [x, y] = xy(deg, LABELS);
      const opacity = labelOpacity(deg, covered);
      return opacity === 0
        ? nothing
        : svg`<text class="label" x=${x} y=${y} opacity=${opacity === 1 ? nothing : opacity.toFixed(2)}>${labels[i]}</text>`;
    })}
  `;
};

export const compassStyles = css`
  .compass {
    position: relative;
    container-type: inline-size;
  }
  .disc {
    fill: var(--vitrine-divider);
    fill-opacity: 0.4;
  }
  .house {
    filter: var(--vitrine-compass-image-filter, grayscale(0.5));
  }
  .scrim {
    fill: var(--card-background-color, white);
    fill-opacity: var(--vitrine-compass-scrim, 0.25);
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
  .label {
    font-size: 9px;
    font-weight: var(--vitrine-weight-medium);
    fill: var(--vitrine-text-secondary);
    text-anchor: middle;
    dominant-baseline: central;
  }
`;
