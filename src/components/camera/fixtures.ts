import { mdiCar, mdiCat, mdiPackageVariantClosed, mdiWalk } from "@mdi/js";
import { LitElement, css, html } from "lit";
import { type EpochMs, epochMs } from "~/design/epoch";
import { FrameLoop } from "~/design/motion";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import { fakeHass } from "~/testing/hass";
import {
  type Detection,
  type DetectionKind,
  type Footage,
  type Session,
  type Span,
  mergeSpans,
  sessions,
} from "~/design/footage";
import type { FootageSource } from "./source";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const HISTORY = 48 * HOUR;

interface Scene {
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

const detectionsFor = (scene: Scene, now: number): Detection[] => {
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

const sizeOf = (scene: Scene | undefined): [width: number, height: number] =>
  scene?.fisheye ? [480, 480] : [640, 360];

const PRE_MS = 3_000;
const POST_MS = 5_000;

// Like events-only recording: footage around each detection and nothing in between.
const eventRecordings = (detections: readonly Detection[]): Span[] =>
  mergeSpans(
    detections.map((d) => ({ start: epochMs(d.start - PRE_MS), end: epochMs(d.end + POST_MS) })),
  );

const stamp = (t: number): string =>
  local(t).toPlainDateTime().toString({ smallestUnit: "second" }).replace("T", " ");

// One frame of a made-up camera picture: sky, ground, a few shapes and whatever was detected.
const draw = (
  ctx: CanvasRenderingContext2D,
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
    if (t < d.start || t > d.end) continue;
    const icon = ICONS[d.kind];
    if (!icon) continue;
    const progress = (t - d.start) / (d.end - d.start);
    const size = h * 0.35;
    ctx.save();
    ctx.translate(-size + progress * (w + size), h * 0.82 - size);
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

// The fake camera's video, drawn from the made-up scene.
class FakeCamera extends LitElement {
  static properties = {
    scene: { attribute: false },
    at: { attribute: false },
    detections: { attribute: false },
  };

  declare scene?: Scene;
  declare at: EpochMs | null;
  declare detections: readonly Detection[];

  private loop = new FrameLoop(this, () => {
    this.paint();
    return true;
  });

  constructor() {
    super();
    this.at = null;
    this.detections = [];
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.loop.start();
  }

  private paint(): void {
    const canvas = this.renderRoot.querySelector("canvas");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !this.scene) return;
    draw(
      ctx,
      canvas.width,
      canvas.height,
      this.scene,
      this.at ?? Temporal.Now.instant().epochMilliseconds,
      this.detections,
    );
  }

  protected render() {
    const [width, height] = sizeOf(this.scene);
    return html`<canvas width=${width} height=${height}></canvas>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  `;
}

if (!customElements.get("vitrine-fake-camera"))
  customElements.define("vitrine-fake-camera", FakeCamera);

// A replacement for HA's player that shows the made-up scene as its live stream.
class FakeStream extends LitElement {
  static properties = { stateObj: { attribute: false } };
  declare stateObj?: HassEntityState;

  protected render() {
    return html`<vitrine-fake-camera
      .scene=${SCENES.find((s) => s.id === this.stateObj?.entity_id)}
    ></vitrine-fake-camera>`;
  }
}

if (!customElements.get("ha-camera-stream")) customElements.define("ha-camera-stream", FakeStream);

export type Recording = "events" | "continuous";

const picture = (width: number, height: number, ...args: [Scene, number, readonly Detection[]]) => {
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  draw(canvas.getContext("2d")!, width, height, ...args);
  return canvas.toDataURL("image/jpeg", 0.8);
};

export const fakeSource = (recording: Recording): FootageSource => {
  const now = Temporal.Now.instant().epochMilliseconds;
  const footage = new Map<string, Footage & { detections: Detection[] }>();
  const thumbnails = new Map<string, string>();
  for (const scene of SCENES) {
    const detections = detectionsFor(scene, now);
    const recordings =
      recording === "events"
        ? eventRecordings(detections)
        : [{ start: epochMs(now - HISTORY), end: epochMs(now + 365 * 24 * HOUR) }];
    footage.set(scene.id, { recordings, detections, sessions: sessions(detections) });
  }
  const sceneOf = (entity: string) => SCENES.find((s) => s.id === entity);
  return {
    load: async (entity, range) => {
      const all = footage.get(entity);
      const inside = (s: Span) => s.end >= range.start && s.start <= range.end;
      return {
        recordings: all?.recordings.filter(inside) ?? [],
        sessions: all?.sessions.filter(inside) ?? [],
      };
    },
    recorded: (entity, frame) =>
      html`<vitrine-fake-camera
        .scene=${sceneOf(entity)}
        .at=${frame.at}
        .detections=${footage.get(entity)?.detections ?? []}
      ></vitrine-fake-camera>`,
    thumbnail: (entity: string, session: Session) => {
      const scene = sceneOf(entity);
      if (!scene) return undefined;
      const key = `${entity}@${session.start}`;
      const smart = session.detections.find((d) => ICONS[d.kind]) ?? session.detections[0]!;
      const url =
        thumbnails.get(key) ??
        picture(192, 108, scene, (smart.start + smart.end) / 2, session.detections);
      thumbnails.set(key, url);
      return url;
    },
    release: () => undefined,
  };
};

const PICTURE = "/api/camera_proxy/";

export const cameraHass = (language: string): HomeAssistant => ({
  ...fakeHass({
    language,
    entities: SCENES.map((s) => ({
      id: s.id,
      state: "recording",
      name: s.name,
      attributes: { entity_picture: `${PICTURE}${s.id}?token=fake` },
    })),
  }),
  // Draws the camera's still picture.
  hassUrl: (path = "") => {
    const url = new URL(path, "http://ha");
    const scene = SCENES.find((s) => url.pathname === PICTURE + s.id);
    return scene
      ? picture(...sizeOf(scene), scene, Number(url.searchParams.get("time")), [])
      : path;
  },
});
