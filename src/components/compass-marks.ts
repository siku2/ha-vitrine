import { type TemplateResult, css, html, svg } from "lit";
import { RING, gap, placeAt, point } from "./compass";

// Half the width of an arc marker, in degrees.
const ARC = 9;

// Points further apart than this, in degrees, aren't joined, so a jump doesn't cut across the disc.
const MAX_STEP = 20;

// A short arc just inside the ring at `bearing`, like the current wind direction. `cls` sets its look.
export const arcMarker = (bearing: number, cls: string) => {
  const r = RING - 3;
  return svg`<path class=${`marker ${cls}`} d=${`M${point(bearing - ARC, r)} A${r} ${r} 0 0 1 ${point(bearing + ARC, r)}`}></path>`;
};

export interface TrackPoint {
  bearing: number;
  // Hidden points open a gap, like the sun below the horizon.
  shown: boolean;
}

// A line along the ring through `points`, in order. `cls` sets its look.
export const track = (points: readonly TrackPoint[], cls: string) => {
  const runs: string[][] = [];
  let run: string[] | undefined;
  let last: number | undefined;
  for (const p of points) {
    if (!p.shown || (last !== undefined && gap(last, p.bearing) > MAX_STEP)) run = undefined;
    last = p.shown ? p.bearing : undefined;
    if (!p.shown) continue;
    if (!run) runs.push((run = []));
    run.push(point(p.bearing, RING));
  }
  return runs
    .filter((r) => r.length > 1)
    .map((r) => svg`<path class=${`track ${cls}`} d=${`M${r.join(" L")}`}></path>`);
};

// A badge this close, in degrees, would cover an arc marker.
const CLEAR = ARC + 7;

// Moved out this far, a badge sits just outside the ring.
const LIFTED = RING + 10;

// An icon on the ring at `bearing`, over the SVG. It hides the cardinal letter it covers.
// Near one of the `marks`, it moves outside the ring so the mark stays visible.
// The move waits a moment, so a gust past the badge doesn't make it jump.
export const badge = (
  bearing: number,
  icon: TemplateResult,
  opts: { tone?: string; opacity?: number; small?: boolean; marks?: readonly number[] } = {},
) => {
  const lifted = opts.marks?.some((m) => gap(m, bearing) < CLEAR);
  return html`<div
    class="badge ${opts.tone ?? ""} ${opts.small ? "small" : ""} ${lifted ? "lifted" : ""}"
    style="${placeAt(bearing, lifted ? LIFTED : RING)}${opts.opacity === undefined ? "" : `; opacity: ${opts.opacity.toFixed(2)}`}"
  >
    ${icon}
  </div>`;
};

export const compassMarkStyles = css`
  .marker {
    fill: none;
    stroke: var(--vitrine-marker-color, var(--vitrine-text));
    stroke-width: 2.5;
    stroke-linecap: round;
  }
  .track {
    fill: none;
    stroke: var(--vitrine-track-color, var(--vitrine-text-secondary));
    stroke-opacity: 0.7;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .badge {
    position: absolute;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 9cqw;
    height: 9cqw;
    border-radius: 50%;
    background: var(--vitrine-card-background);
    color: var(--vitrine-badge-color, var(--vitrine-text));
    --mdc-icon-size: 7cqw;
    transition-property: left, top;
    transition-duration: 0.4s;
    transition-delay: 15s;
  }
  .badge.lifted {
    transition-delay: 5s;
  }
  .badge.small {
    --mdc-icon-size: 5.5cqw;
  }
`;
