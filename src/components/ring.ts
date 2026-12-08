import { css, nothing, svg } from "lit";
import type { CssColor } from "~/design/color";

export interface RingGeometry {
  cx: number;
  cy: number;
  r: number;
}

export interface RingSegment {
  color: CssColor;
  value: number;
}

const GAP_DEG = 14;

export const polar = ({ cx, cy }: RingGeometry, deg: number, r: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

const arcPath = (g: RingGeometry, a0: number, a1: number): string => {
  const [x0, y0] = polar(g, a0, g.r);
  const [x1, y1] = polar(g, a1, g.r);
  return `M${x0},${y0} A${g.r},${g.r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1}`;
};

// A track with one arc per segment, sized by share and starting at the top.
// The gap between arcs shrinks as one segment approaches the full circle.
export const ring = (g: RingGeometry, segments: RingSegment[]) => {
  const total = segments.reduce((a, s) => a + Math.max(s.value, 0), 0);
  let angle = -90;
  const arcs = segments.map(({ color, value }) => {
    const share = total > 0 ? Math.max(value, 0) / total : 0;
    const sweep = share * 360;
    const gap = GAP_DEG * Math.min(1, (1 - share) * 20);
    const start = angle + gap / 2;
    const arc = sweep - gap;
    angle += sweep;
    if (arc >= 359.9)
      return svg`<circle class="ring-seg" cx=${g.cx} cy=${g.cy} r=${g.r} style="--c: ${color}"></circle>`;
    if (arc <= 0.5) return nothing;
    return svg`<path class="ring-seg" d=${arcPath(g, start, start + arc)} style="--c: ${color}"></path>`;
  });
  return svg`
    <circle class="ring-track" cx=${g.cx} cy=${g.cy} r=${g.r}></circle>
    ${arcs}
  `;
};

export const ringStyles = css`
  .ring-track,
  .ring-seg {
    fill: none;
    stroke-width: var(--vitrine-ring-width, 6);
  }
  .ring-track {
    stroke: var(--vitrine-divider);
  }
  .ring-seg {
    stroke: var(--c);
    stroke-linecap: round;
  }
`;
