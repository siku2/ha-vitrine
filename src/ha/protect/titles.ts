import { type EpochMs, epochMs } from "~/design/epoch";
import type { DetectionKind } from "~/design/footage";

export interface ProtectEvent {
  id: string;
  start: EpochMs;
  end: EpochMs;
  kinds: DetectionKind[];
}

// HA's media source only gives a title like "12/21/26 17:30:23 1m 17s Object Detection - Animal".
// The time is in the server's time zone.
const TITLE = /^(\d\d)\/(\d\d)\/(\d\d) (\d\d):(\d\d):(\d\d) ((?:\d+[hms] )+)(.+)$/;

const UNIT_MS: Record<string, number> = { h: 3_600_000, m: 60_000, s: 1_000 };

const OBJECTS: Record<string, DetectionKind> = {
  person: "person",
  face: "person",
  animal: "animal",
  package: "package",
};

// Vehicles come with their color and type, like "White Suv".
const objectKind = (name: string): DetectionKind => OBJECTS[name.toLowerCase()] ?? "vehicle";

const kindsOf = (text: string): DetectionKind[] | undefined => {
  if (text === "Motion Event" || text === "Ring Event") return ["motion"];
  if (text.startsWith("Audio Detection")) return ["audio"];
  const objects = /^Object Detection - (.+)$/.exec(text)?.[1];
  if (!objects) return undefined;
  return [...new Set(objects.split(", ").map((o) => objectKind(o.split(":")[0]!)))];
};

const durationMs = (text: string): number =>
  text
    .trim()
    .split(" ")
    .reduce((sum, part) => sum + Number(part.slice(0, -1)) * UNIT_MS[part.at(-1)!]!, 0);

export const parseEvent = (
  id: string,
  title: string,
  timeZone: string,
): ProtectEvent | undefined => {
  const m = TITLE.exec(title);
  if (!m) return undefined;
  const [, month, day, year, hour, minute, second, duration, text] = m;
  const kinds = kindsOf(text!);
  if (!kinds) return undefined;
  const start = Temporal.PlainDateTime.from({
    year: 2000 + Number(year),
    month: Number(month),
    day: Number(day),
    hour: Number(hour),
    minute: Number(minute),
    second: Number(second),
  }).toZonedDateTime(timeZone).epochMilliseconds;
  return { id, start: epochMs(start), end: epochMs(start + durationMs(duration!)), kinds };
};
