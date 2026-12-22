import type { TemplateResult } from "lit";
import type { EpochMs } from "~/design/epoch";

export const DETECTION_KINDS = [
  "person",
  "vehicle",
  "animal",
  "package",
  "audio",
  "motion",
] as const;

export type DetectionKind = (typeof DETECTION_KINDS)[number];

export const KIND_ICONS: Record<DetectionKind, string> = {
  person: "mdi:walk",
  vehicle: "mdi:car",
  animal: "mdi:paw",
  package: "mdi:package-variant-closed",
  audio: "mdi:waveform",
  motion: "mdi:motion-sensor",
};

export interface Span {
  start: EpochMs;
  end: EpochMs;
}

export interface Detection extends Span {
  kind: DetectionKind;
  // The source's own ID, like a Protect event.
  id?: string;
}

// Detections close together in time, like a cat that walks past. Shown as one event.
export interface Session extends Span {
  // Most specific first. Plain motion comes last.
  kinds: DetectionKind[];
  detections: Detection[];
}

// Both lists are sorted by start time.
export interface Footage {
  recordings: Span[];
  detections: Detection[];
}

export interface Playback {
  // Null while live.
  at: EpochMs | null;
  playing: boolean;
  speed: number;
  // The user drags the timeline. Only quick previews make sense.
  scrubbing: boolean;
  muted: boolean;
  // From 0 to 1.
  volume: number;
}

// Screens fire this with `true` while they wait for video. The clock pauses meanwhile.
export const WAITING_EVENT = "screen-waiting";
// Screens that play video fire this with the time of each frame. The clock uses it.
export const TIME_EVENT = "screen-time";

// Where a camera's footage comes from, like the UniFi Protect integration.
export interface FootageSource {
  load(entity: string, range: Span): Promise<Footage>;
  // A still picture that updates now and then, for the dashboard.
  preview(entity: string): TemplateResult;
  screen(entity: string, playback: Playback): TemplateResult;
  // Undefined until it's ready. Callers render often enough to pick it up later.
  thumbnail(entity: string, session: Session): string | undefined;
}

// Detections that start within this time after the last one ended join its session.
const JOIN_MS = 5_000;

const rank = (kind: DetectionKind): number => DETECTION_KINDS.indexOf(kind);

// Motion only counts when nothing more specific was detected.
export const shownKinds = (session: Session): DetectionKind[] => {
  const specific = session.kinds.filter((k) => k !== "motion");
  return specific.length > 0 ? specific : session.kinds;
};

export const sessions = (detections: readonly Detection[]): Session[] => {
  const sorted = [...detections].sort((a, b) => a.start - b.start);
  const out: Session[] = [];
  for (const d of sorted) {
    const last = out.at(-1);
    if (last && d.start <= last.end + JOIN_MS) {
      last.detections.push(d);
      if (d.end > last.end) last.end = d.end;
      if (!last.kinds.includes(d.kind)) last.kinds.push(d.kind);
    } else {
      out.push({ start: d.start, end: d.end, kinds: [d.kind], detections: [d] });
    }
  }
  for (const s of out) s.kinds.sort((a, b) => rank(a) - rank(b));
  return out;
};

export const recordingAt = (recordings: readonly Span[], at: number): Span | undefined =>
  recordings.find((r) => r.start <= at && at < r.end);

export const nextRecording = (recordings: readonly Span[], at: number): Span | undefined =>
  recordings.find((r) => r.start > at);

// A time in a gap moves to a recording within `grace`. Else it moves to the recording
// closest to it on the side of `from` it moved to, or live. Overshooting an event or
// stopping before it both select that event.
export const snap = (
  recordings: readonly Span[],
  to: number,
  from: number,
  now: number,
  grace = 0,
): number | null => {
  if (recordingAt(recordings, to)) return to;
  const near = recordings.find((r) => r.start - grace <= to && to < r.end + grace);
  if (near) return near.start;
  const forward = to >= from;
  const distance = (r: Span) => (to < r.start ? r.start - to : to - r.end);
  let best: Span | undefined;
  for (const r of recordings) {
    if (forward ? r.start <= from : r.end > from) continue;
    if (!best || distance(r) < distance(best)) best = r;
  }
  if (forward && (!best || now - to < distance(best))) return null;
  return best?.start ?? null;
};
