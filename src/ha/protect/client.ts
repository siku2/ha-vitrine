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
// The smaller chunks close to live, where a full one isn't recorded yet.
const LIVE_CHUNK_MS = 10_000;
// Protect lists an event when it ends. Events that began before midnight can show up later.
const SETTLE_MS = 3_600_000;
// Protect rounds durations down to seconds.
const MIN_EVENT_MS = 1_000;
const DAY_MS = 86_400_000;

export const isProtectCamera = (hass: HomeAssistant, entity: string): boolean =>
  hass.entities[entity]?.platform === "unifiprotect";

// The event that a time belongs to, from the start of its recording.
export const sessionAt = (sessions: readonly Session[], at: EpochMs): Session | undefined =>
  sessions.filter((s) => s.start - PRE_MS <= at && at <= s.end).at(-1);

const roundOut = (start: number, end: number): Span => ({
  start: epochMs(Math.floor(start / 1000) * 1000),
  end: epochMs(Math.ceil(end / 1000) * 1000),
});

// The stretch of video that holds `at`, cut to limit the size of one download.
export const cutChunk = (
  recordings: readonly Span[],
  at: EpochMs,
  now: number,
): Span | undefined => {
  const recording = recordingAt(recordings, at);
  if (!recording) return undefined;
  const { start, end } = recording;
  if (end <= now) {
    const from = start + Math.floor((at - start) / CHUNK_MS) * CHUNK_MS;
    return roundOut(from, Math.min(end, from + CHUNK_MS));
  }
  // The start of an ongoing recording moves with every load. Its chunks follow the clock.
  for (const size of [CHUNK_MS, LIVE_CHUNK_MS]) {
    const from = Math.floor(at / size) * size;
    if (from + size <= now) return roundOut(Math.max(start, from), from + size);
  }
  return undefined;
};

interface Clip {
  url: Promise<string>;
  abort: AbortController;
}

// Recordings from HA's UniFi Protect integration, through its media source and video proxy.
export class ProtectClient {
  hass: HomeAssistant;

  private cameras?: Promise<Map<string, Camera>>;
  private known = new Map<string, Camera>();
  private days = new Map<string, Day>();
  private urls = new SignedUrls();
  private clips = new Map<string, Clip>();
  // Refreshed recordings can be cut differently. The chunk that is playing stays.
  private playing?: { entity: string; chunk: Span };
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
    // Protect cameras have no picture while they're offline or in privacy mode.
    const device = entity ? this.hass.entities[entity]?.device_id : this.deviceNamed(item.title);
    return nvr && id && id !== "all" && device ? [[device, { nvr, id }]] : [];
  }

  private deviceNamed(name: string): string | undefined {
    const { entities, devices } = this.hass;
    const found = Object.keys(entities)
      .filter((id) => id.startsWith("camera.") && isProtectCamera(this.hass, id))
      .map((id) => entities[id]?.device_id)
      .find((id) => typeof id === "string" && devices[id]?.name === name);
    return found ?? undefined;
  }

  private async camera(entity: string): Promise<Camera> {
    const known = this.known.get(entity);
    if (known) return known;
    const device = this.hass.entities[entity]?.device_id;
    const camera = device ? (await this.discover()).get(device) : undefined;
    if (!camera) {
      this.cameras = undefined;
      throw new Error(`Protect doesn't list ${entity}`);
    }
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
    if (cached && (cached.loaded >= cached.ends + SETTLE_MS || now - cached.loaded < FRESH_MS))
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
    return {
      recordings: this.alwaysRecords(entity)
        ? [{ start: range.start, end: epochMs(range.end + DAY_MS) }]
        : mergeSpans(
            events.map((e) => ({
              start: epochMs(e.start - PRE_MS),
              end: epochMs(Math.max(e.end, e.start + MIN_EVENT_MS)),
            })),
          ),
      sessions: sessions(
        events.flatMap((e) =>
          e.kinds.map((kind) => ({ start: e.start, end: e.end, kind, id: e.id })),
        ),
      ),
    };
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

  chunkAt(entity: string, recordings: readonly Span[], at: EpochMs): Span | undefined {
    const last = this.playing;
    if (last?.entity === entity && last.chunk.start <= at && at < last.chunk.end) return last.chunk;
    const chunk = cutChunk(recordings, at, Temporal.Now.instant().epochMilliseconds);
    this.playing = chunk && { entity, chunk };
    return chunk;
  }

  // The proxy can't serve ranges and the index comes last, so the video element can't stream it.
  // One download is quicker.
  private async download(path: string, signal: AbortSignal): Promise<string> {
    const response = await fetch(await this.urls.get(this.hass, path), { signal });
    if (!response.ok) throw new Error(`${response.status} for ${path}`);
    return URL.createObjectURL(await response.blob());
  }

  // A URL of the video for `span`.
  async video(entity: string, span: Span): Promise<string> {
    const camera = await this.camera(entity);
    const from = toInstant(span.start).toString();
    const to = toInstant(span.end).toString();
    const path = `/api/unifiprotect/video/${camera.nvr}/${camera.id}/${from}/${to}`;
    const clip = this.clips.get(path) ?? this.request(path);
    // Moves the clip to the end. The oldest ones come first.
    this.clips.delete(path);
    this.clips.set(path, clip);
    this.drop(KEEP_CLIPS);
    return clip.url;
  }

  private request(path: string): Clip {
    const abort = new AbortController();
    const clip = { abort, url: this.download(path, abort.signal) };
    clip.url.catch(() => {
      if (this.clips.get(path) === clip) this.clips.delete(path);
    });
    return clip;
  }

  // Downloads what comes after `chunk`. Playback then goes on without a break.
  prefetch(entity: string, recordings: readonly Span[], chunk: Span): void {
    const now = Temporal.Now.instant().epochMilliseconds;
    const at = recordingAt(recordings, chunk.end)
      ? chunk.end
      : nextRecording(recordings, chunk.end)?.start;
    const next = at === undefined ? undefined : cutChunk(recordings, at, now);
    const key = next && `${entity}:${next.start}`;
    if (!next || key === this.prefetched) return;
    this.prefetched = key;
    void this.video(entity, next).catch(() => undefined);
  }

  private drop(keep: number): void {
    for (const [path, clip] of [...this.clips].slice(0, Math.max(0, this.clips.size - keep))) {
      this.clips.delete(path);
      clip.abort.abort();
      void clip.url.then(
        (url) => URL.revokeObjectURL(url),
        () => undefined,
      );
    }
  }

  // Frees the downloaded clips.
  release(): void {
    this.drop(0);
    this.prefetched = undefined;
    this.playing = undefined;
  }
}
