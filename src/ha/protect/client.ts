import { type EpochMs, epochMs, toEpochMs, toInstant } from "~/design/epoch";
import {
  type Footage,
  type Session,
  type Span,
  mergeSpans,
  nextRecording,
  recordingAt,
  sessions,
} from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import { type MediaItem, SignedUrls, browseMedia } from "~/ha/media";
import { type ProtectEvent, parseEvent } from "./titles";

interface Camera {
  nvr: string;
  id: string;
}

interface Day {
  loaded: EpochMs;
  // The events are final after this.
  ends: EpochMs;
  events: Promise<ProtectEvent[]>;
}

const ROOT = "media-source://unifiprotect";
const BROWSE = /^media-source:\/\/unifiprotect\/([^:]+):browse:([^:]+)$/;
const EVENT = /:event:([^:]+)$/;
const PROXY = /\/api\/camera_proxy\/(camera\.[^?/]+)/;

// Protect records a few seconds before each detection. Clips are aligned by their end.
// Recordings end with the detections because footage is certain to exist until then.
const PRE_MS = 4_000;
// One video download. Protect sends about 1 MB per second of 4K video.
const CHUNK_MS = 60_000;
// The current day changes all the time, so it's loaded again after this.
const FRESH_MS = 15_000;
// Downloaded clips kept for going back and forth. Each is up to about 60 MB.
const KEEP_CLIPS = 4;

export const isProtectCamera = (hass: HomeAssistant, entity: string): boolean =>
  hass.entities[entity]?.platform === "unifiprotect";

// Recordings from HA's UniFi Protect integration, through its media source and video proxy.
export class ProtectClient {
  hass: HomeAssistant;

  private cameras?: Promise<Map<string, Camera>>;
  private known = new Map<string, Camera>();
  private days = new Map<string, Day>();
  private footage = new Map<string, Footage>();
  private urls = new SignedUrls();
  private clips = new Map<string, Promise<string>>();
  // The last one, so a failed download isn't tried again with every frame.
  private prefetched?: string;

  constructor(hass: HomeAssistant) {
    this.hass = hass;
  }

  // Protect cameras by HA device. One NVR lists its cameras directly, several list their NVRs.
  private discover(): Promise<Map<string, Camera>> {
    if (this.cameras) return this.cameras;
    const find = async () => {
      const root = await browseMedia(this.hass, ROOT);
      const consoles = root.media_content_id.endsWith(":browse")
        ? [root]
        : await Promise.all(
            (root.children ?? []).map((c) => browseMedia(this.hass, c.media_content_id)),
          );
      return new Map(consoles.flatMap((c) => c.children ?? []).flatMap((i) => this.read(i)));
    };
    const cameras = find();
    this.cameras = cameras;
    cameras.catch(() => (this.cameras = undefined));
    return cameras;
  }

  private read(item: MediaItem): [string, Camera][] {
    const [, nvr, id] = BROWSE.exec(item.media_content_id) ?? [];
    const entity = PROXY.exec(item.thumbnail ?? "")?.[1];
    const device = entity && this.hass.entities[entity]?.device_id;
    return nvr && id && id !== "all" && device ? [[device, { nvr, id }]] : [];
  }

  private async camera(entity: string): Promise<Camera> {
    const known = this.known.get(entity);
    if (known) return known;
    const device = this.hass.entities[entity]?.device_id;
    const camera = device ? (await this.discover()).get(device) : undefined;
    if (!camera) throw new Error(`${entity} isn't a UniFi Protect camera`);
    this.known.set(entity, camera);
    return camera;
  }

  private alwaysRecords(entity: string): boolean {
    const device = this.hass.entities[entity]?.device_id;
    const select = Object.values(this.hass.entities).find(
      (e) => e?.device_id === device && e?.translation_key === "recording_mode",
    );
    return !!select && this.hass.states[select.entity_id]?.state === "always";
  }

  private day(camera: Camera, date: Temporal.PlainDate): Promise<ProtectEvent[]> {
    const key = `${camera.id}:${date.toString()}`;
    const now = toEpochMs(Temporal.Now.instant());
    const cached = this.days.get(key);
    if (cached && (cached.loaded >= cached.ends || now - cached.loaded < FRESH_MS))
      return cached.events;
    const zone = this.hass.config.time_zone;
    const range = `${date.year}:${date.month}:${date.day}`;
    const id = `${ROOT}/${camera.nvr}:browse:${camera.id}:all:range:${range}`;
    const events = browseMedia(this.hass, id).then((day) =>
      (day.children ?? []).flatMap((item) => {
        const event = EVENT.exec(item.media_content_id)?.[1];
        const parsed = event && parseEvent(event, item.title, zone);
        return parsed ? [parsed] : [];
      }),
    );
    events.catch(() => this.days.delete(key));
    const ends = toEpochMs(date.add({ days: 1 }).toZonedDateTime(zone).toInstant());
    this.days.set(key, { loaded: now, ends, events });
    return events;
  }

  async load(entity: string, range: Span): Promise<Footage> {
    const camera = await this.camera(entity);
    const zone = this.hass.config.time_zone;
    const dateAt = (at: EpochMs) => toInstant(at).toZonedDateTimeISO(zone).toPlainDate();
    const last = dateAt(range.end);
    const days: Promise<ProtectEvent[]>[] = [];
    for (let d = dateAt(range.start); Temporal.PlainDate.compare(d, last) <= 0;) {
      days.push(this.day(camera, d));
      d = d.add({ days: 1 });
    }
    const events = (await Promise.all(days))
      .flat()
      .filter((e) => e.end >= range.start && e.start <= range.end);
    const footage: Footage = {
      recordings: this.alwaysRecords(entity)
        ? [{ start: range.start, end: range.end }]
        : mergeSpans(events.map((e) => ({ start: epochMs(e.start - PRE_MS), end: e.end }))),
      sessions: sessions(
        events.flatMap((e) =>
          e.kinds.map((kind) => ({ start: e.start, end: e.end, kind, id: e.id })),
        ),
      ),
    };
    this.footage.set(entity, footage);
    return footage;
  }

  // Undefined for events that Protect has no picture of.
  thumbnail(entity: string, session: Session): string | Promise<string> | undefined {
    const camera = this.known.get(entity);
    const id = (
      session.detections.find((d) => d.kind === session.kinds[0] && d.id) ?? session.detections[0]
    )?.id;
    if (!camera || !id) return undefined;
    return this.urls.get(this.hass, `/api/unifiprotect/thumbnail/${camera.nvr}/${id}?width=320`);
  }

  // The event that a time belongs to, from the start of its recording.
  sessionAt(entity: string, at: EpochMs): Session | undefined {
    return this.footage
      .get(entity)
      ?.sessions.filter((s) => s.start - PRE_MS <= at && at <= s.end)
      .at(-1);
  }

  // The stretch of video that holds `at`, cut to limit the size of one download.
  chunkAt(entity: string, at: EpochMs): Span | undefined {
    const recording = recordingAt(this.footage.get(entity)?.recordings ?? [], at);
    if (!recording) return undefined;
    const index = Math.floor((at - recording.start) / CHUNK_MS);
    const start = recording.start + index * CHUNK_MS;
    return {
      start: epochMs(Math.floor(start / 1000) * 1000),
      end: epochMs(Math.ceil(Math.min(recording.end, start + CHUNK_MS) / 1000) * 1000),
    };
  }

  // The proxy can't serve ranges and the index comes last, so the video element can't stream it.
  // One download is quicker.
  private async download(path: string): Promise<string> {
    const response = await fetch(await this.urls.get(this.hass, path));
    if (!response.ok) throw new Error(`${response.status} for ${path}`);
    return URL.createObjectURL(await response.blob());
  }

  // A URL of the video for `span`.
  async video(entity: string, span: Span): Promise<string> {
    const camera = await this.camera(entity);
    const from = toInstant(span.start).toString();
    const to = toInstant(span.end).toString();
    const path = `/api/unifiprotect/video/${camera.nvr}/${camera.id}/${from}/${to}`;
    const clip = this.clips.get(path) ?? this.download(path);
    // Moves the clip to the end. The oldest ones come first.
    this.clips.delete(path);
    this.clips.set(path, clip);
    clip.catch(() => this.clips.delete(path));
    this.drop(KEEP_CLIPS);
    return clip;
  }

  // Downloads what comes after `chunk`, so playback doesn't stop in between.
  prefetch(entity: string, chunk: Span): void {
    const recordings = this.footage.get(entity)?.recordings ?? [];
    const following = nextRecording(recordings, chunk.end);
    const next =
      this.chunkAt(entity, chunk.end) ?? (following && this.chunkAt(entity, following.start));
    const key = next && `${entity}:${next.start}`;
    if (!next || key === this.prefetched) return;
    this.prefetched = key;
    void this.video(entity, next).catch(() => undefined);
  }

  private drop(keep: number): void {
    for (const [path, clip] of [...this.clips].slice(0, this.clips.size - keep)) {
      this.clips.delete(path);
      void clip.then(
        (url) => URL.revokeObjectURL(url),
        () => undefined,
      );
    }
  }

  // Frees the downloaded clips.
  release(): void {
    this.drop(0);
    this.prefetched = undefined;
  }
}
