import { type CssColor, themeColor } from "./color";
import type { EpochMs } from "./epoch";
import { type DetectionKind, type Footage, type Session, mergeSpans, recordingAt } from "./footage";

// Easy to tell apart, also for color-blind people. The names are always next to them.
const COLORS = (
  ["blue", "orange", "teal", "red", "indigo", "pink", "light-green", "brown"] as const
).map(themeColor);

// The colors for cameras, where the user picked some. The others get the ones that are left.
export const cameraColors = (picked: readonly (CssColor | undefined)[]): CssColor[] => {
  const free = COLORS.filter((c) => !picked.includes(c));
  const colors = free.length > 0 ? free : COLORS;
  let next = 0;
  return picked.map((c) => c ?? colors[next++ % colors.length]!);
};

// An event with the camera that recorded it.
export interface CameraSession extends Session {
  camera: string;
}

// The part of a camera's footage that has one of `kinds`. No kinds means everything.
export const filterFootage = (footage: Footage, kinds: ReadonlySet<DetectionKind>): Footage => {
  if (kinds.size === 0) return footage;
  const sessions = footage.sessions.filter((s) => s.kinds.some((k) => kinds.has(k)));
  return {
    sessions,
    recordings: footage.recordings.filter((r) =>
      sessions.some((s) => s.start < r.end && s.end > r.start),
    ),
  };
};

// The footage of several cameras as one, for a shared clock.
export const joinFootage = (
  cameras: ReadonlyMap<string, Footage>,
): Omit<Footage, "sessions"> & { sessions: CameraSession[] } => ({
  recordings: mergeSpans([...cameras.values()].flatMap((f) => f.recordings)),
  sessions: [...cameras]
    .flatMap(([camera, f]) => f.sessions.map((s) => ({ ...s, camera })))
    .sort((a, b) => a.start - b.start),
});

export const recordingCameras = (cameras: ReadonlyMap<string, Footage>, at: number): string[] =>
  [...cameras].filter(([, f]) => recordingAt(f.recordings, at)).map(([camera]) => camera);

interface ColoredSlice {
  start: EpochMs;
  end: EpochMs;
  color: CssColor;
  row: number;
  rows: number;
}

// The recordings of all cameras for one track. Where they overlap, each camera gets a row.
export const sliceRecordings = (
  cameras: readonly { color: CssColor; footage: Footage }[],
): ColoredSlice[] => {
  const all = cameras.flatMap(({ color, footage }, order) =>
    footage.recordings.map((r) => ({ ...r, color, order })),
  );
  const times = [...new Set(all.flatMap((r) => [r.start, r.end]))].sort((a, b) => a - b);
  all.sort((a, b) => a.start - b.start);
  const out: ColoredSlice[] = [];
  let next = 0;
  let active: typeof all = [];
  for (const [i, start] of times.entries()) {
    const end = times[i + 1];
    if (end === undefined) break;
    active = active.filter((r) => r.end > start);
    while (next < all.length && all[next]!.start <= start) active.push(all[next++]!);
    active.sort((a, b) => a.order - b.order);
    active.forEach(({ color }, row) => out.push({ start, end, color, row, rows: active.length }));
  }
  return out;
};
