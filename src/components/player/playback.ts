import type { ReactiveController, ReactiveControllerHost } from "lit";
import { type EpochMs, epochMs, toEpochMs } from "~/design/epoch";
import {
  type Footage,
  type Session,
  nextRecording,
  recordingAt,
  sameSession,
  sessionAt,
  snap,
} from "~/design/footage";
import { FrameLoop } from "~/design/motion";

export const SPEEDS = [1, 2, 4, 8] as const;
const SKIP_MS = 10_000;
// This close to the start of a recording, skipping back does nothing.
const START_MS = 1_000;
// Seeking this close to now goes live.
const LIVE_MS = 2_000;
// An event counts from a little before to a little after its detections.
const PAD_MS = 3_000;
// The clock runs on its own when the video stops sending frame times for this long.
const DRIVEN_MS = 300;
const GLIDE_MS = 250;
// How often the time moves on while the picture is live or paused.
const IDLE_MS = 1_000;
// The longest step of the clock. It would jump ahead after a hidden tab shows again otherwise.
const MAX_STEP_MS = 250;

// Fires for each frame of recorded video, with the time it shows.
export class FrameTimeEvent extends Event {
  constructor(readonly at: EpochMs) {
    super("frame-time", { bubbles: true, composed: true });
  }
}

// Fires when the picture starts or stops waiting for video. The clock pauses meanwhile.
export class WaitingEvent extends Event {
  constructor(readonly waiting: boolean) {
    super("waiting-change", { bubbles: true, composed: true });
  }
}

export interface Position {
  // Null while live.
  at: EpochMs | null;
  playing: boolean;
  speed: number;
}

// The shared clock of a player and its timeline. It moves through the recordings, skips the gaps
// between them and goes live after the last one.
export class Playback implements ReactiveController {
  at: EpochMs | null = null;
  playing = true;
  speed: number = SPEEDS[0];
  waiting = false;
  // Paused while live. The live picture stays and stands still.
  held = false;
  // Counts the jumps. A failed download is tried again after one.
  seeks = 0;
  now = toEpochMs(Temporal.Now.instant());
  footage?: Footage;
  // The events that `jump` stops at.
  sessions: readonly Session[] = [];

  // The event that the user picked. Others can overlap it.
  private picked?: Session;
  private scrubbedFrom?: number;
  private glide?: { from: number; to: number | null; elapsed: number };
  private sinceFrame = Infinity;
  private idle = 0;
  private readonly loop: FrameLoop;

  constructor(private readonly host: ReactiveControllerHost) {
    host.addController(this);
    this.loop = new FrameLoop(host, (dt) => this.step(dt));
  }

  hostConnected(): void {
    this.loop.start();
  }

  // The end of a gesture never arrives then.
  hostDisconnected(): void {
    this.scrubbedFrom = undefined;
  }

  get live(): boolean {
    return this.at === null;
  }

  // Whether the picture is the live one, moving or held.
  get showsLive(): boolean {
    return this.live || this.held;
  }

  get time(): EpochMs {
    return this.at ?? this.now;
  }

  // The time jumps around, so only quick previews make sense.
  get scrubbing(): boolean {
    return this.scrubbedFrom !== undefined || this.glide !== undefined;
  }

  get position(): Position {
    const { at, playing, speed } = this;
    return this.held ? { at: null, playing: true, speed } : { at, playing, speed };
  }

  // Starts over at a position, live by default.
  reset({ at = null, playing = true, speed = SPEEDS[0] }: Partial<Position> = {}): void {
    this.scrubbedFrom = undefined;
    this.seek(at);
    this.playing = playing;
    this.speed = speed;
  }

  seek(to: number | null): void {
    this.glide = undefined;
    this.picked = undefined;
    this.seeks++;
    this.move(to);
  }

  // Shows an event or a recording from its start.
  play(from: number): void {
    this.playing = true;
    this.seek(from);
  }

  // Shows an event from its start.
  pick(session: Session): void {
    this.scrubbedFrom = undefined;
    this.play(session.start);
    this.picked = session;
  }

  goLive(): void {
    this.playing = true;
    this.seek(null);
  }

  toggle(): void {
    this.playing = !this.playing;
    if (this.at === null) {
      this.at = this.now;
      this.held = true;
    } else if (this.held) {
      const recorded = recordingAt(this.footage?.recordings ?? [], this.at);
      this.move(recorded ? this.at : null);
    }
    this.host.requestUpdate();
  }

  setSpeed(speed: number): void {
    this.speed = speed;
    this.host.requestUpdate();
  }

  // Where a skip ends. It stays in the current recording or goes live, and is undefined when
  // neither is possible.
  skipTarget(direction: -1 | 1): number | undefined {
    const recordings = this.footage?.recordings;
    if (!recordings || (this.live && direction > 0)) return undefined;
    const at = this.time;
    const to = at + direction * SKIP_MS;
    if (recordingAt(recordings, to) || to >= this.now - LIVE_MS) return to;
    const start = direction < 0 ? recordingAt(recordings, at)?.start : undefined;
    return start !== undefined && at - start > START_MS ? start : undefined;
  }

  skip(direction: -1 | 1): void {
    const target = this.skipTarget(direction);
    if (target !== undefined) this.seek(target);
  }

  // To the start of the previous or next event. Goes live after the last one.
  jump(direction: -1 | 1): void {
    const at = this.time;
    const target =
      direction < 0
        ? this.sessions.findLast((s) => s.start < at - PAD_MS)
        : this.sessions.find((s) => s.start > at + 1_000);
    if (target) {
      this.seek(target.start);
      this.picked = target;
    } else if (direction > 0) this.goLive();
  }

  scrub(to: number): void {
    this.scrubbedFrom ??= this.time;
    this.seek(to);
  }

  // Ends a scrub or picks a time. A time in a gap glides to a recording, so the jump is easy to follow.
  // `session` is the event that the user picked, if any.
  settle(to: number, grace = 0, session?: Session): void {
    const from = this.scrubbedFrom ?? this.time;
    this.scrubbedFrom = undefined;
    const recordings = this.footage?.recordings;
    const target = recordings ? snap(recordings, to, from, this.now, grace) : to;
    this.seek(to);
    this.picked = session;
    if (this.live) return;
    if (target !== to) this.glide = { from: to, to: target, elapsed: 0 };
  }

  // Follows the frames of the video.
  follow(at: EpochMs): void {
    if (this.at === null || !this.playing || this.scrubbing) return;
    this.sinceFrame = 0;
    this.at = at;
    this.host.requestUpdate();
  }

  wait(waiting: boolean): void {
    if (waiting === this.waiting) return;
    this.waiting = waiting;
    this.host.requestUpdate();
  }

  // The event at the current time.
  get session(): Session | undefined {
    // Loading the footage again makes new objects.
    const picked = this.sessions.filter((s) => sameSession(s, this.picked));
    return (
      sessionAt(picked, this.time, PAD_MS, PAD_MS) ??
      sessionAt(this.sessions, this.time, PAD_MS, PAD_MS)
    );
  }

  private move(to: number | null): void {
    const at = to === null || to >= this.now - LIVE_MS ? null : epochMs(to);
    // Live and recorded pictures each report for themselves whether they wait.
    if ((at === null) !== this.showsLive) this.waiting = false;
    this.held = false;
    // The live picture always plays, except while it's held.
    if (at === null && this.scrubbedFrom === undefined) this.playing = true;
    this.at = at;
    this.host.requestUpdate();
  }

  private step(elapsed: number): boolean {
    const dt = Math.min(elapsed, MAX_STEP_MS);
    this.now = toEpochMs(Temporal.Now.instant());
    this.sinceFrame += dt;
    const g = this.glide;
    if (g) {
      g.elapsed += dt;
      const p = Math.min(1, g.elapsed / GLIDE_MS);
      const to = g.to ?? this.now;
      this.at = epochMs(g.from + (to - g.from) * (1 - (1 - p) ** 3));
      this.host.requestUpdate();
      if (p === 1) this.seek(g.to);
    } else if (this.at !== null && this.playing && !this.scrubbing && !this.waiting) {
      if (this.sinceFrame > DRIVEN_MS) this.advance(this.at + dt * this.speed);
      else this.advance(this.at);
    } else {
      this.idle += dt;
      if (this.idle >= IDLE_MS) {
        this.idle = 0;
        this.host.requestUpdate();
      }
    }
    return true;
  }

  private advance(to: number): void {
    const recordings = this.footage?.recordings;
    if (recordings && !recordingAt(recordings, to))
      this.move(nextRecording(recordings, to)?.start ?? null);
    else if (to !== this.at) this.move(to);
  }
}
