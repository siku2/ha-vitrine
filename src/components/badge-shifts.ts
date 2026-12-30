import type { ReactiveControllerHost } from "lit";
import { Proximity, type Range } from "./proximity";

// A mark this close to a badge is under it.
const MARK: Range = { near: 16, away: 22 };

// Badges this close to each other overlap.
const BADGE: Range = { near: 13, away: 17 };

// Far enough out to uncover a mark on the ring, in badge widths.
const LIFT = 0.5;

export interface PlacedBadge {
  // Identifies the badge between updates.
  key: object;
  bearing: number;
}

// Moves badges off the ring when something else is at the same bearing. They keep their bearing.
export class BadgeShifts {
  private marks = new WeakMap<object, Proximity>();
  private pairs = new WeakMap<object, WeakMap<object, Proximity>>();

  constructor(
    private readonly host: ReactiveControllerHost,
    private readonly now?: () => number,
  ) {}

  // How far each badge moves outward, in badge widths. Of badges that overlap, the last one keeps
  // its place, and the others move toward the center. `marks` are bearings to leave uncovered.
  update(badges: readonly PlacedBadge[], marks: readonly number[]): Map<object, number> {
    const levels = new Map<object, number>();
    const shifts = new Map<object, number>();
    const above: PlacedBadge[] = [];
    for (const badge of badges.toReversed()) {
      const taken = above
        .filter((other) => this.pair(badge.key, other.key).update(badge.bearing, [other.bearing]))
        .map((other) => levels.get(other.key));
      let level = 0;
      while (taken.includes(level)) level++;
      const lifted = this.mark(badge.key).update(badge.bearing, marks);
      levels.set(badge.key, level);
      shifts.set(badge.key, level > 0 ? -level : lifted ? LIFT : 0);
      above.push(badge);
    }
    return shifts;
  }

  private mark(key: object): Proximity {
    let p = this.marks.get(key);
    if (!p) this.marks.set(key, (p = new Proximity(this.host, MARK, this.now)));
    return p;
  }

  private pair(key: object, other: object): Proximity {
    let own = this.pairs.get(key);
    if (!own) this.pairs.set(key, (own = new WeakMap()));
    let p = own.get(other);
    if (!p) own.set(other, (p = new Proximity(this.host, BADGE, this.now)));
    return p;
  }
}
