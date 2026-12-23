import { localize as t } from "~/i18n";
import { type EpochMs, epochMs } from "./epoch";
import type { Icon } from "./icon";

export const DETECTION_KINDS = [
  "person",
  "vehicle",
  "animal",
  "package",
  "audio",
  "motion",
] as const;

export type DetectionKind = (typeof DETECTION_KINDS)[number];

export const KIND_ICONS: Record<DetectionKind, Icon> = {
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
  kinds: [DetectionKind, ...DetectionKind[]];
  detections: Detection[];
  // Its recording, for cameras that only record events. Starts a bit earlier than the event.
  recording?: Span;
  // The camera, for events of several ones.
  camera?: string;
}

// What a camera recorded. Both lists are sorted by start time.
export interface Footage {
  recordings: Span[];
  sessions: Session[];
}

// Detections that start within this time after the last one ended join its session.
const JOIN_MS = 5_000;

const rank = (kind: DetectionKind): number => DETECTION_KINDS.indexOf(kind);

// Motion only counts when nothing more specific was detected.
export const shownKinds = (session: Session): DetectionKind[] => {
  const specific = session.kinds.filter((k) => k !== "motion");
  return specific.length > 0 ? specific : session.kinds;
};

export const sameSession = (a: Session | undefined, b: Session | undefined): boolean =>
  !!a && !!b && a.start === b.start && a.camera === b.camera;

export const kindsText = (session: Session): string =>
  shownKinds(session)
    .map((k) => t(`detection.${k}`))
    .join(", ");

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

// The latest event at a time. It counts from `before` ms before its start to `after` ms after its
// end.
export const sessionAt = (
  list: readonly Session[],
  at: number,
  before: number,
  after = 0,
): Session | undefined => list.findLast((s) => s.start - before <= at && at <= s.end + after);

export const recordingAt = (recordings: readonly Span[], at: number): Span | undefined =>
  recordings.find((r) => r.start <= at && at < r.end);

export const nextRecording = (recordings: readonly Span[], at: number): Span | undefined =>
  recordings.find((r) => r.start > at);

// A time in a gap moves to a recording within `grace`. Else it moves to the recording
// closest to it on the side of `from` it moved to, or live. Before the first one, it moves there. Overshooting an event or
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
  return (best ?? recordings[0])?.start ?? null;
};

// Joins spans that touch or overlap.
export const mergeSpans = (spans: readonly Span[]): Span[] => {
  const out: Span[] = [];
  for (const s of [...spans].sort((a, b) => a.start - b.start)) {
    const last = out.at(-1);
    if (last && s.start <= last.end) last.end = epochMs(Math.max(last.end, s.end));
    else out.push({ start: s.start, end: s.end });
  }
  return out;
};

export const sameSpan = (a: Span | undefined, b: Span | undefined): boolean =>
  !!a && !!b && a.start === b.start && a.end === b.end;
