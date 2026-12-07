import { Chain, Curve, type FlowPath, type Point } from "~/components/curve";
import { type RingGeometry, polar } from "~/components/ring";

export const W = 400;
export const H = 400;
const SLOT = 96;
const TILE_W = 92;
export const TILE_H = 92;
export const CX = W / 2;
export const CY = H / 2;

// Distance from the top of a tile to the center of its icon.
export const ICON_CY = 24;
const ICON_GAP = 26;

const TOP_Y = TILE_H;
const BOTTOM_Y = H - TILE_H + 4;

const SIDE_X = TILE_W / 2 + 2;
const CORNER = 10;

export type Row = "top" | "bottom" | "left" | "right";

export interface Layout {
  ring: RingGeometry;
  line(row: Row, x: number, angle: number): FlowPath;
  // Vertical center of the production total on the trunk. The consumption total mirrors it.
  totalY?: number;
}

const mirror = ([x, y]: Point): Point => [x, H - y];

const sideLine = (ring: RingGeometry, row: Row, x: number, gap: number): FlowPath => {
  const angle = row === "left" ? 180 : 0;
  const start: Point = [row === "left" ? x + ICON_GAP : x - ICON_GAP, CY];
  return Curve.line(start, polar(ring, angle, ring.r + gap));
};

// Curves that fan into the ring, each at its own angle.
const fanLayout = (r: number, gap: number): Layout => {
  const ring = { cx: CX, cy: CY, r };
  return {
    ring,
    line(row, x, angle) {
      if (row === "left" || row === "right") return sideLine(ring, row, x, gap);
      const end = polar(ring, angle, r + gap);
      const control = polar(ring, angle, r + gap + 35);
      if (row === "top") return new Curve([x, TOP_Y], [x, TOP_Y + 40], control, end);
      return new Curve([x, BOTTOM_Y], [x, BOTTOM_Y - 40], control, end);
    },
  };
};

// Branches drop onto a horizontal bar and one trunk leads from the bar into the ring.
const busLayout = (): Layout => {
  const r = 50;
  const ring = { cx: CX, cy: CY, r };
  const busY = TOP_Y + 26;
  const trunkEnd = CY - r - 10;

  // Built for the top row. The bottom row passes `mirror` to flip it vertically.
  const branch = (x: number, f: (p: Point) => Point): FlowPath => {
    const line = (a: Point, b: Point) => Curve.line(f(a), f(b));
    const curve = (a: Point, b: Point, c: Point, d: Point) => new Curve(f(a), f(b), f(c), f(d));
    const dx = CX - x;
    if (Math.abs(dx) < 0.01) return line([x, TOP_Y], [CX, trunkEnd]);
    const s = Math.sign(dx);
    // Tiles close to the center get tighter corners. The path then never folds back while a tile slides past.
    const c = Math.min(CORNER, Math.abs(dx) / 2);
    const k = 0.55 * c;
    return new Chain([
      line([x, TOP_Y], [x, busY - c]),
      curve([x, busY - c], [x, busY - c + k], [x + s * (c - k), busY], [x + s * c, busY]),
      line([x + s * c, busY], [CX - s * c, busY]),
      curve([CX - s * c, busY], [CX - s * (c - k), busY], [CX, busY + c - k], [CX, busY + c]),
      line([CX, busY + c], [CX, trunkEnd]),
    ]);
  };

  return {
    ring,
    totalY: (busY + CORNER + trunkEnd) / 2,
    line(row, x) {
      if (row === "left" || row === "right") return sideLine(ring, row, x, 10);
      return branch(x, row === "top" ? (p) => p : mirror);
    },
  };
};

const LAYOUTS = {
  curved: () => fanLayout(56, 24),
  busbar: busLayout,
} satisfies Record<string, () => Layout>;

export type LineStyle = keyof typeof LAYOUTS;
export const LINE_STYLES = Object.keys(LAYOUTS) as LineStyle[];

export const layoutFor = (style: LineStyle): Layout => LAYOUTS[style]();

// Places `n` tiles centered in a row. Each line meets the ring at its own angle.
// Rows with many tiles get narrower slots so they still fit the card.
export const rowLayout = (row: Row, n: number, i: number) => {
  if (row === "left") return { x: SIDE_X, angle: 180, width: TILE_W };
  if (row === "right") return { x: W - SIDE_X, angle: 0, width: TILE_W };
  const slot = Math.min(SLOT, W / n);
  const step = n > 1 ? Math.min(28, 120 / (n - 1)) : 0;
  const offset = i - (n - 1) / 2;
  return {
    x: W / 2 + offset * slot,
    angle: row === "top" ? -90 + offset * step : 90 - offset * step,
    width: Math.min(TILE_W, slot - 4),
  };
};
