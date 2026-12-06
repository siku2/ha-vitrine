import type { ReactiveController, ReactiveControllerHost } from "lit";

const EASE_TAU = 160;

export const easeFactor = (dt: number): number => 1 - Math.exp(-dt / EASE_TAU);

export const approach = (cur: number, target: number, k: number, eps: number): number =>
  Math.abs(target - cur) > eps ? cur + (target - cur) * k : target;

// Calls `step` once per frame until it returns false. Stops when the host disconnects.
export class FrameLoop implements ReactiveController {
  private raf: number | null = null;
  private last = 0;
  private readonly step: (dt: number) => boolean;

  constructor(host: ReactiveControllerHost, step: (dt: number) => boolean) {
    this.step = step;
    host.addController(this);
  }

  start(): void {
    if (this.raf !== null) return;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  hostDisconnected(): void {
    if (this.raf !== null) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  private frame = (now: number): void => {
    const moving = this.step(Math.max(0, now - this.last));
    this.last = now;
    this.raf = moving ? requestAnimationFrame(this.frame) : null;
  };
}
