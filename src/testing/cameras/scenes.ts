import { mdiCar, mdiCat, mdiPackageVariantClosed, mdiWalk } from "@mdi/js";
import { epochMs } from "~/design/epoch";
import { type Detection, type DetectionKind, type Span, mergeSpans } from "~/design/footage";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
export const HISTORY = 48 * HOUR;

export interface Scene {
  id: string;
  name: string;
  seed: number;
  hue: number;
  // How often each kind shows up, relative to the others.
  kinds: Partial<Record<DetectionKind, number>>;
  // The last event was this many minutes ago.
  lastMinutes: number;
  // A square picture with a round image in it.
  fisheye?: true;
}

export const SCENES: Scene[] = [
  {
    id: "camera.front_door",
    name: "Front door",
    seed: 3,
    hue: 30,
    kinds: { person: 5, package: 1, animal: 2, motion: 2 },
    lastMinutes: 4,
  },
  {
    id: "camera.garden",
    name: "Garden",
    seed: 11,
    hue: 110,
    kinds: { animal: 5, person: 1, audio: 1, motion: 4 },
    lastMinutes: 37,
  },
  {
    id: "camera.driveway",
    name: "Driveway",
    seed: 23,
    hue: 210,
    kinds: { vehicle: 5, person: 3, motion: 2 },
    lastMinutes: 95,
  },
  {
    id: "camera.carport",
    name: "Carport",
    seed: 31,
    hue: 50,
    kinds: { person: 4, vehicle: 3, motion: 2 },
    lastMinutes: 12,
    fisheye: true,
  },
];

const ICONS: Partial<Record<DetectionKind, string>> = {
  person: mdiWalk,
  vehicle: mdiCar,
  animal: mdiCat,
  package: mdiPackageVariantClosed,
};

// A small seeded random generator. Every story shows the same events.
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return ((x ^ (x >>> 14)) >>> 0) / 4_294_967_296;
};

const pick = (
  rand: () => number,
  weights: Partial<Record<DetectionKind, number>>,
): DetectionKind => {
  const entries = Object.entries(weights) as [DetectionKind, number][];
  let r = rand() * entries.reduce((sum, [, w]) => sum + w, 0);
  for (const [kind, w] of entries) {
    r -= w;
    if (r <= 0) return kind;
  }
  return entries[0]![0];
};

const local = (t: number) =>
  Temporal.Instant.fromEpochMilliseconds(Math.round(t)).toZonedDateTimeISO(
    Temporal.Now.timeZoneId(),
  );

const hourOf = (t: number): number => {
  const d = local(t);
  return d.hour + d.minute / 60;
};

// Daylight from 0 at night to 1 at noon.
const daylight = (t: number): number => Math.max(0, Math.sin(((hourOf(t) - 6) / 12) * Math.PI));

export const detectionsFor = (scene: Scene, now: number): Detection[] => {
  const rand = random(scene.seed);
  const out: Detection[] = [];
  const event = (start: number) => {
    const kind = pick(rand, scene.kinds);
    const length = (8 + rand() * 40) * 1000;
    out.push({ start: epochMs(start), end: epochMs(start + length), kind });
    // Most smart detections come with motion around them.
    if (kind !== "motion" && kind !== "audio" && rand() < 0.8) {
      out.push({
        start: epochMs(start - 2000),
        end: epochMs(start + length + 3000),
        kind: "motion",
      });
    }
  };
  const last = now - scene.lastMinutes * MINUTE;
  for (let t = now - HISTORY; t < last - 10 * MINUTE;) {
    // Busier in the day than at night.
    const rate = 0.3 + 2.5 * daylight(t);
    t += (-Math.log(1 - rand()) * HOUR) / rate;
    if (t < last - 10 * MINUTE) event(t);
  }
  event(last);
  return out;
};

export const sizeOf = (scene: Scene | undefined): [width: number, height: number] =>
  scene?.fisheye ? [480, 480] : [640, 360];

const PRE_MS = 3_000;
const POST_MS = 5_000;

// Like events-only recording: footage around each detection and nothing in between.
export const eventRecordings = (detections: readonly Detection[]): Span[] =>
  mergeSpans(
    detections.map((d) => ({ start: epochMs(d.start - PRE_MS), end: epochMs(d.end + POST_MS) })),
  );

const stamp = (t: number): string =>
  local(t).toPlainDateTime().toString({ smallestUnit: "second" }).replace("T", " ");

// Where a detected object is in the picture. Sounds and motion have none.
const objectAt = (d: Detection, t: number, w: number, h: number) => {
  const icon = ICONS[d.kind];
  if (!icon || t < d.start || t > d.end) return undefined;
  const size = h * 0.35;
  const progress = (t - d.start) / (d.end - d.start);
  return { icon, size, x: -size + progress * (w + size), y: h * 0.82 - size };
};

// One frame of a made-up camera picture: sky, ground, a few shapes and whatever was detected.
export const draw = (
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  w: number,
  h: number,
  scene: Scene,
  t: number,
  detections: readonly Detection[],
): void => {
  const day = daylight(t);
  ctx.save();
  if (scene.fisheye) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, w / 2, 0, 2 * Math.PI);
    ctx.clip();
  }
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
  const light = (l: number) =>
    day > 0.15 ? `hsl(${scene.hue} 30% ${l * day + 8}%)` : `hsl(0 0% ${l * 0.35}%)`;
  sky.addColorStop(0, light(75));
  sky.addColorStop(1, light(60));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = light(35);
  ctx.fillRect(0, h * 0.6, w, h * 0.4);

  const rand = random(scene.seed * 7);
  ctx.fillStyle = light(22);
  for (let i = 0; i < 5; i++) {
    const bw = w * (0.08 + rand() * 0.2);
    const bh = h * (0.15 + rand() * 0.35);
    ctx.fillRect(rand() * w, h * 0.6 - bh, bw, bh);
  }

  for (const d of detections) {
    const object = objectAt(d, t, w, h);
    if (!object) continue;
    const { icon, size, x, y } = object;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    ctx.fillStyle = day > 0.15 ? "#222" : "#ddd";
    ctx.fill(new Path2D(icon));
    ctx.restore();
  }

  ctx.restore();

  ctx.font = `${Math.round(h * 0.045)}px monospace`;
  ctx.fillStyle = "#fff";
  ctx.shadowColor = "#000";
  ctx.shadowBlur = 3;
  ctx.fillText(stamp(t), w * 0.02, h * 0.07);
  ctx.shadowBlur = 0;
};

type Draw = [scene: Scene, at: number, detections: readonly Detection[]];

const canvas = (width: number, height: number) =>
  Object.assign(document.createElement("canvas"), { width, height });

// A frame as a data URL.
export const still = (...frame: Draw): string => {
  const [width, height] = sizeOf(frame[0]);
  const picture = canvas(width, height);
  draw(picture.getContext("2d")!, width, height, ...frame);
  return picture.toDataURL("image/jpeg", 0.8);
};

// Like Protect's thumbnails, a square around the detected object.
export const thumbnail = (scene: Scene, detection: Detection, all: readonly Detection[]) => {
  const at = (detection.start + detection.end) / 2;
  const [width, height] = sizeOf(scene);
  const full = canvas(width, height);
  draw(full.getContext("2d")!, width, height, scene, at, all);
  const object = objectAt(detection, at, width, height);
  const side = object ? object.size * 1.6 : height;
  const x = object ? object.x + object.size / 2 : width / 2;
  const y = object ? object.y + object.size / 2 : height / 2;
  const square = canvas(320, 320);
  square.getContext("2d")!.drawImage(full, x - side / 2, y - side / 2, side, side, 0, 0, 320, 320);
  return square.toDataURL("image/jpeg", 0.8);
};
