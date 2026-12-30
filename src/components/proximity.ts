import type { ReactiveControllerHost } from "lit";
import { gap } from "./compass";

// How close something counts as near, and how far it has to go to count as away again, in degrees.
export interface Range {
  near: number;
  away: number;
}

export const NEAR_AFTER = 5_000;
export const AWAY_AFTER = 15_000;

// Whether something on the ring is near a bearing.
// A change waits a moment. A gust past a badge doesn't make it jump.
export class Proximity {
  private isNear?: boolean;
  // When the pending change started.
  private since?: number;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly host: ReactiveControllerHost,
    private readonly range: Range,
    private readonly now = () => Temporal.Now.instant().epochMilliseconds,
  ) {}

  update(bearing: number, others: readonly number[]): boolean {
    const { near, away } = this.range;
    const distance = Math.min(Infinity, ...others.map((m) => gap(m, bearing)));
    // The first answer has nothing to wait for.
    if (this.isNear === undefined) return (this.isNear = distance < near);
    const starts = this.isNear ? distance >= away : distance < near;
    const holds = this.isNear ? distance >= near : distance < away;
    if (this.since === undefined ? !starts : !holds) {
      this.cancel();
      return this.isNear;
    }
    const now = this.now();
    this.since ??= now;
    const wait = (this.isNear ? AWAY_AFTER : NEAR_AFTER) - (now - this.since);
    if (wait <= 0) {
      this.cancel();
      return (this.isNear = !this.isNear);
    }
    this.timer ??= setTimeout(() => {
      this.timer = undefined;
      this.host.requestUpdate();
    }, wait);
    return this.isNear;
  }

  private cancel() {
    this.since = undefined;
    clearTimeout(this.timer);
    this.timer = undefined;
  }
}
