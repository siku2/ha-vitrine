import { html } from "lit";
import { type EpochMs, epochMs, toInstant } from "~/design/epoch";
import type { HomeAssistant } from "~/ha/hass";
import { callWS } from "~/ha/ws";
import {
  type Detection,
  type Footage,
  type FootageSource,
  type Playback,
  type Session,
  type Span,
  nextRecording,
  recordingAt,
  sessions,
} from "./footage";
import "./clip";
import "./live";
import { type ProtectEvent, parseEvent } from "./titles";

interface BrowseItem {
  title: string;
  media_content_id: string;
  thumbnail: string | null;
  children?: BrowseItem[];
}

interface Camera {
  nvr: string;
  id: string;
}

const ROOT = "media-source://unifiprotect";
const BROWSE = /^media-source:\/\/unifiprotect\/([^:]+):browse:([^:]+)$/;
const EVENT = /:event:([^:]+)$/;
const PROXY = /\/api\/camera_proxy\/(camera\.[^?/]+)/;

const MINUTE = 60_000;
// Protect records a few seconds before each detection. Clips are aligned by their end.
// Recordings end with the detections because footage is certain to exist until then.
const PRE_MS = 4_000;
const POST_MS = 0;
// One video download. Protect sends about 1 MB per second of 4K video.
const CHUNK_MS = MINUTE;
// The current day changes all the time, so it's loaded again after this.
const TODAY_MS = 15_000;
const SIGN_SECONDS = 3_600;
// Downloaded clips kept for going back and forth. Each is up to about 60 MB.
const KEEP_CLIPS = 4;

const merge = (spans: Span[]): Span[] => {
  const out: Span[] = [];
  for (const s of [...spans].sort((a, b) => a.start - b.start)) {
    const last = out.at(-1);
    if (last && s.start <= last.end) last.end = epochMs(Math.max(last.end, s.end));
    else out.push({ ...s });
  }
  return out;
};

const detections = (events: ProtectEvent[]): Detection[] =>
  events.flatMap((e) => e.kinds.map((kind) => ({ start: e.start, end: e.end, kind, id: e.id })));

// Footage from HA's UniFi Protect integration, through its media source and video proxy.
export class ProtectSource implements FootageSource {
  hass?: HomeAssistant;

  private cameras?: Promise<Map<string, Camera>>;
  private days = new Map<string, { loaded: number; events: Promise<ProtectEvent[]> }>();
  private resolved = new Map<string, Camera>();
  private footage = new Map<string, Footage>();
  private signed = new Map<string, string | Promise<string>>();
  private clips = new Map<string, Promise<string>>();
  private fetched = new Set<string>();

  private get api(): HomeAssistant {
    if (!this.hass) throw new Error("No hass");
    return this.hass;
  }

  private browse(id: string): Promise<BrowseItem> {
    return callWS<BrowseItem>(this.api, {
      type: "media_source/browse_media",
      media_content_id: id,
    });
  }

  // Protect cameras by HA device. One NVR lists its cameras directly, several list their NVRs.
  private discover(): Promise<Map<string, Camera>> {
    this.cameras ??= (async () => {
      const root = await this.browse(ROOT);
      const consoles = root.media_content_id.endsWith(":browse")
        ? [root]
        : await Promise.all((root.children ?? []).map((c) => this.browse(c.media_content_id)));
      const out = new Map<string, Camera>();
      for (const item of consoles.flatMap((c) => c.children ?? [])) {
        const [, nvr, id] = BROWSE.exec(item.media_content_id) ?? [];
        const entity = PROXY.exec(item.thumbnail ?? "")?.[1];
        const device = entity && this.api.entities[entity]?.device_id;
        if (nvr && id && id !== "all" && device) out.set(device, { nvr, id });
      }
      return out;
    })();
    this.cameras.catch(() => (this.cameras = undefined));
    return this.cameras;
  }

  private async camera(entity: string): Promise<Camera> {
    const device = this.api.entities[entity]?.device_id;
    const camera = device ? (await this.discover()).get(device) : undefined;
    if (!camera) throw new Error(`${entity} isn't a UniFi Protect camera`);
    this.resolved.set(entity, camera);
    return camera;
  }

  private alwaysRecording(entity: string): boolean {
    const hass = this.api;
    const device = hass.entities[entity]?.device_id;
    const select = Object.values(hass.entities).find(
      (e) => e?.device_id === device && e?.translation_key === "recording_mode",
    );
    return !!select && hass.states[select.entity_id]?.state === "always";
  }

  private day(camera: Camera, date: Temporal.PlainDate, today: boolean): Promise<ProtectEvent[]> {
    const key = `${camera.id}:${date.toString()}`;
    const now = Temporal.Now.instant().epochMilliseconds;
    const cached = this.days.get(key);
    if (cached && (!today || now - cached.loaded < TODAY_MS)) return cached.events;
    const zone = this.api.config.time_zone;
    const id = `${ROOT}/${camera.nvr}:browse:${camera.id}:all:range:${date.year}:${date.month}:${date.day}`;
    const events = this.browse(id).then((day) =>
      (day.children ?? []).flatMap((item) => {
        const event = EVENT.exec(item.media_content_id)?.[1];
        const parsed = event && parseEvent(event, item.title, zone);
        return parsed ? [parsed] : [];
      }),
    );
    events.catch(() => this.days.delete(key));
    this.days.set(key, { loaded: now, events });
    return events;
  }

  async load(entity: string, range: Span): Promise<Footage> {
    const camera = await this.camera(entity);
    const zone = this.api.config.time_zone;
    const today = Temporal.Now.plainDateISO(zone);
    const first = toInstant(range.start).toZonedDateTimeISO(zone).toPlainDate();
    const last = toInstant(range.end).toZonedDateTimeISO(zone).toPlainDate();
    const dates: Temporal.PlainDate[] = [];
    for (let d = first; Temporal.PlainDate.compare(d, last) <= 0; d = d.add({ days: 1 }))
      dates.push(d);
    const events = (
      await Promise.all(dates.map((d) => this.day(camera, d, d.equals(today))))
    ).flat();
    const inside = (s: Span) => s.end >= range.start && s.start <= range.end;
    const found = detections(events)
      .filter(inside)
      .sort((a, b) => a.start - b.start);
    const recordings = this.alwaysRecording(entity)
      ? [{ ...range }]
      : merge(
          events.map((e) => ({ start: epochMs(e.start - PRE_MS), end: epochMs(e.end + POST_MS) })),
        );
    const footage = { recordings, detections: found };
    this.footage.set(entity, footage);
    return footage;
  }

  private sign(path: string): string | Promise<string> {
    const cached = this.signed.get(path);
    if (cached) return cached;
    const hass = this.api;
    const pending = callWS<{ path: string }>(hass, {
      type: "auth/sign_path",
      path,
      expires: SIGN_SECONDS,
    }).then(
      (r) => {
        const url = hass.hassUrl(r.path);
        this.signed.set(path, url);
        return url;
      },
      (err: unknown) => {
        this.signed.delete(path);
        throw err;
      },
    );
    this.signed.set(path, pending);
    return pending;
  }

  thumbnail(entity: string, session: Session): string | undefined {
    const camera = this.resolved.get(entity);
    const kind = session.kinds[0];
    const id = (session.detections.find((d) => d.kind === kind && d.id) ?? session.detections[0])
      ?.id;
    if (!camera || !id) return undefined;
    const url = this.sign(`/api/unifiprotect/thumbnail/${camera.nvr}/${id}?width=320`);
    return typeof url === "string" ? url : undefined;
  }

  // The stretch of video that holds `at`, cut to limit the size of one download.
  private chunk(entity: string, at: EpochMs): Span | undefined {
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
    const response = await fetch(await this.sign(path));
    if (!response.ok) throw new Error(`${response.status} for ${path}`);
    return URL.createObjectURL(await response.blob());
  }

  private video(camera: Camera, span: Span): Promise<string> {
    const iso = (ms: EpochMs) => toInstant(ms).toString();
    const path = `/api/unifiprotect/video/${camera.nvr}/${camera.id}/${iso(span.start)}/${iso(span.end)}`;
    const clip = this.clips.get(path) ?? this.download(path);
    this.clips.delete(path);
    this.clips.set(path, clip);
    clip.catch(() => this.clips.delete(path));
    for (const [old, url] of [...this.clips].slice(0, -KEEP_CLIPS)) {
      this.clips.delete(old);
      void url.then(
        (u) => URL.revokeObjectURL(u),
        () => undefined,
      );
    }
    return clip;
  }

  // The next stretch downloads while this one plays, so playback doesn't stop in between.
  private prefetch(entity: string, camera: Camera, chunk: Span, at: EpochMs): void {
    if (at < (chunk.start + chunk.end) / 2) return;
    const recordings = this.footage.get(entity)?.recordings ?? [];
    const following = nextRecording(recordings, chunk.end);
    const next =
      this.chunk(entity, chunk.end) ?? (following && this.chunk(entity, following.start));
    const key = `${camera.id}:${next?.start}`;
    if (next && !this.fetched.has(key)) {
      this.fetched.add(key);
      void this.video(camera, next).catch(() => undefined);
    }
  }

  // The event's thumbnail stands in while scrubbing, so nothing downloads until the scrub ends.
  private poster(entity: string, at: EpochMs): string | undefined {
    const session = sessions(this.footage.get(entity)?.detections ?? [])
      .filter((s) => s.start - PRE_MS <= at)
      .at(-1);
    return session && at <= session.end + POST_MS ? this.thumbnail(entity, session) : undefined;
  }

  preview(entity: string) {
    return html`<vitrine-camera-still .hass=${this.hass} .entity=${entity}></vitrine-camera-still>`;
  }

  screen(entity: string, playback: Playback) {
    const hass = this.hass;
    if (playback.at === null)
      return html`<vitrine-camera-live
        .hass=${hass}
        .entity=${entity}
        .muted=${playback.muted}
        .volume=${playback.volume}
      ></vitrine-camera-live>`;
    const chunk = this.chunk(entity, playback.at);
    const camera = this.resolved.get(entity);
    if (chunk && camera && playback.playing) this.prefetch(entity, camera, chunk, playback.at);
    return html`<vitrine-clip-player
      .playback=${playback}
      .chunk=${chunk}
      .poster=${this.poster(entity, playback.at)}
      .url=${async (span: Span) => this.video(await this.camera(entity), span)}
    ></vitrine-clip-player>`;
  }
}
