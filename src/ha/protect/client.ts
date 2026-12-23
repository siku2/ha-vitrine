import { type EpochMs, epochMs, toEpochMs, toInstant } from "~/design/epoch";
import {
  type Footage,
  type Session,
  type Span,
  mergeSpans,
  recordingAt,
  sessions,
} from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import { type MediaItem, SignedUrls, browseMedia } from "~/ha/media";
import { ProtectClips } from "./clips";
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
export const PRE_MS = 4_000;
// The current day changes all the time, so it's loaded again after this.
const FRESH_MS = 15_000;
// Protect lists an event when it ends. Events that began before midnight can show up later.
const SETTLE_MS = 3_600_000;
// Protect rounds durations down to seconds.
const MIN_EVENT_MS = 1_000;
const DAY_MS = 86_400_000;
const KEEP_DAYS_MS = 7 * DAY_MS;

// A doorbell's second camera. HA's media source only has the recordings of the first one.
const PACKAGE_CHANNEL = 3;

// Whether HA has the recordings of a camera.
export const hasRecordings = (hass: HomeAssistant, entity: string): boolean =>
  hass.entities[entity]?.platform === "unifiprotect" &&
  hass.states[entity]?.attributes.channel_id !== PACKAGE_CHANNEL;

// Recordings from HA's UniFi Protect integration, through its media source and video proxy.
export class ProtectClient {
  hass: HomeAssistant;

  private cameras?: Promise<Map<string, Camera>>;
  private known = new Map<string, Camera>();
  private modes = new Map<string, string>();
  private days = new Map<string, Day>();
  private urls = new SignedUrls();
  private downloads = new Map<string, ProtectClips>();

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
      .filter((id) => id.startsWith("camera.") && hasRecordings(this.hass, id))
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
    const mode = select && this.hass.states[select.entity_id]?.state;
    // The mode is unavailable while the camera is offline. Its recordings are still there.
    if (mode && mode !== "unavailable" && mode !== "unknown") this.modes.set(entity, mode);
    return this.modes.get(entity) === "always";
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
    // Older days are never asked for again.
    for (const [k, d] of this.days) if (d.ends < now - KEEP_DAYS_MS) this.days.delete(k);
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
    for (
      let d = dateAt(range.start);
      Temporal.PlainDate.compare(d, last) <= 0;
      d = d.add({ days: 1 })
    )
      days.push(this.day(camera, d));
    const events = (await Promise.all(days))
      .flat()
      .filter((e) => e.end >= range.start && e.start <= range.end);
    const found = sessions(
      events.flatMap((e) =>
        e.kinds.map((kind) => ({ start: e.start, end: e.end, kind, id: e.id })),
      ),
    );
    if (this.alwaysRecords(entity))
      return {
        recordings: [{ start: range.start, end: epochMs(range.end + DAY_MS) }],
        sessions: found,
      };
    const recordings = mergeSpans(
      events.map((e) => ({
        start: epochMs(e.start - PRE_MS),
        end: epochMs(Math.max(e.end, e.start + MIN_EVENT_MS)),
      })),
    );
    return {
      recordings,
      sessions: found.map((s) => ({ ...s, recording: recordingAt(recordings, s.start) })),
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

  // The camera's downloaded video.
  protected clips(entity: string): ProtectClips {
    const clips =
      this.downloads.get(entity) ?? new ProtectClips((span) => this.signVideo(entity, span));
    this.downloads.set(entity, clips);
    return clips;
  }

  private async signVideo(entity: string, span: Span): Promise<string> {
    const { nvr, id } = await this.camera(entity);
    const from = toInstant(span.start).toString();
    const to = toInstant(span.end).toString();
    return this.urls.get(this.hass, `/api/unifiprotect/video/${nvr}/${id}/${from}/${to}`);
  }

  // Frees a camera's downloaded video.
  release(entity: string): void {
    this.downloads.get(entity)?.release();
    this.downloads.delete(entity);
  }
}
