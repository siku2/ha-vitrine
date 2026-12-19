import type { ReactiveControllerHost } from "lit";
import { gap } from "./compass";

// A mark this close, in degrees, starts a lift. Once lifted, the badge returns when marks are AWAY.
export const NEAR = 16;
export const AWAY = 22;

export const LIFT_AFTER = 5_000;
export const RETURN_AFTER = 15_000;

// Whether a badge sits outside the ring, so the marks it would cover stay visible.
// A change waits a moment, so a gust past the badge doesn't make it jump.
export class BadgeLift {
  private lifted?: boolean;
  // When the pending change started.
  private since?: number;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(
    private readonly host: ReactiveControllerHost,
    private readonly now = () => Temporal.Now.instant().epochMilliseconds,
  ) {}

  update(bearing: number, marks: readonly number[]): boolean {
    const distance = Math.min(Infinity, ...marks.map((m) => gap(m, bearing)));
    // The first answer has nothing to wait for.
    if (this.lifted === undefined) return (this.lifted = distance < NEAR);
    const starts = this.lifted ? distance >= AWAY : distance < NEAR;
    const holds = this.lifted ? distance >= NEAR : distance < AWAY;
    if (this.since === undefined ? !starts : !holds) {
      this.cancel();
      return this.lifted;
    }
    const now = this.now();
    this.since ??= now;
    const wait = (this.lifted ? RETURN_AFTER : LIFT_AFTER) - (now - this.since);
    if (wait <= 0) {
      this.cancel();
      return (this.lifted = !this.lifted);
    }
    this.timer ??= setTimeout(() => {
      this.timer = undefined;
      this.host.requestUpdate();
    }, wait);
    return this.lifted;
  }

  private cancel() {
    this.since = undefined;
    clearTimeout(this.timer);
    this.timer = undefined;
  }
}
