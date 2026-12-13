export type Point = readonly [number, number];

// A path that dots can follow at constant speed.
export interface FlowPath {
  readonly length: number;
  readonly path: string;
  at(d: number): Point;
}

const SAMPLES = 32;

// Cubic Bezier curve that can be walked at a constant speed.
export class Curve implements FlowPath {
  readonly length: number;
  private readonly points: [Point, Point, Point, Point];
  private readonly lengths: number[];

  constructor(p0: Point, p1: Point, p2: Point, p3: Point) {
    this.points = [p0, p1, p2, p3];
    this.lengths = [0];
    let prev = p0;
    for (let i = 1; i <= SAMPLES; i++) {
      const p = this.point(i / SAMPLES);
      this.lengths.push(this.lengths[i - 1]! + Math.hypot(p[0] - prev[0], p[1] - prev[1]));
      prev = p;
    }
    this.length = this.lengths[SAMPLES]!;
  }

  static line(a: Point, b: Point): Curve {
    const lerp = (t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    return new Curve(a, lerp(1 / 3), lerp(2 / 3), b);
  }

  get path(): string {
    return `M${this.points[0].join(",")} ${this.segment}`;
  }

  get segment(): string {
    const [, p1, p2, p3] = this.points;
    return `C${[p1, p2, p3].map((p) => p.join(",")).join(" ")}`;
  }

  // Point at distance `d` along the curve.
  at(d: number): Point {
    if (d <= 0) return this.points[0]!;
    if (d >= this.length) return this.points[3]!;
    let i = 1;
    while (this.lengths[i]! < d) i++;
    const l0 = this.lengths[i - 1]!;
    const l1 = this.lengths[i]!;
    if (l1 <= l0) return this.point(i / SAMPLES);
    return this.point((i - 1 + (d - l0) / (l1 - l0)) / SAMPLES);
  }

  private point(t: number): Point {
    const [p0, p1, p2, p3] = this.points as [Point, Point, Point, Point];
    const mt = 1 - t;
    const a = mt * mt * mt;
    const b = 3 * mt * mt * t;
    const c = 3 * mt * t * t;
    const d = t * t * t;
    return [
      a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
      a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
    ];
  }
}

// Curves joined end to end.
export class Chain implements FlowPath {
  readonly length: number;
  private readonly curves: Curve[];

  constructor(curves: Curve[]) {
    this.curves = curves;
    this.length = curves.reduce((a, c) => a + c.length, 0);
  }

  get path(): string {
    const [first, ...rest] = this.curves;
    return [first!.path, ...rest.map((c) => c.segment)].join(" ");
  }

  at(d: number): Point {
    let rest = d;
    for (const curve of this.curves) {
      if (rest <= curve.length) return curve.at(rest);
      rest -= curve.length;
    }
    return this.curves[this.curves.length - 1]!.at(rest);
  }
}
