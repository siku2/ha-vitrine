import { epochMs } from "~/design/epoch";
import type { Detection, DetectionKind, Span } from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import type { MediaItem } from "~/ha/media";
import { provideContexts } from "~/testing/ha-frontend/contexts";
import { type FakeEntity, fakeHass } from "~/testing/hass";
import {
  HISTORY,
  SCENES,
  type Scene,
  detectionsFor,
  eventRecordings,
  still,
  thumbnail,
} from "./scenes";
import { type OfferEvent, addCandidate, answerOffer } from "./live";
import { encode } from "./video";

export type Recording = "events" | "continuous";
export type Network = "fast" | "slow" | "failing";

export interface Settings {
  recording: Recording;
  network: Network;
  // The camera that is offline.
  offline?: string;
}

interface Event extends Detection {
  id: string;
}

const ROOT = "media-source://unifiprotect";
const NVR = "nvr1";
const PICTURE = "/api/camera_proxy/";
const THUMBNAIL = `/api/unifiprotect/thumbnail/${NVR}/`;
const VIDEO = `/api/unifiprotect/video/${NVR}/`;
const SLOW_MS = 8_000;
// The feature flag of cameras with a live stream.
const STREAM = 2;
// Exports start at the keyframe before the requested time.
const KEYFRAME_MS = 4_000;

const TITLES: Record<DetectionKind, string> = {
  person: "Object Detection - Person: 87%",
  vehicle: "Object Detection - White Suv: 91%",
  animal: "Object Detection - Animal: 78%",
  package: "Object Detection - Package: 83%",
  audio: "Audio Detection - Speak",
  motion: "Motion Event",
};

const loaded = Temporal.Now.instant().epochMilliseconds;
const EVENTS = new Map(
  SCENES.map((s): [Scene, Event[]] => [
    s,
    detectionsFor(s, loaded).map((d, i) => ({ ...d, id: `${s.seed}e${i}` })),
  ]),
);

let settings: Settings = { recording: "events", network: "fast" };

const cameraId = (scene: Scene): string => `cam${scene.seed}`;
const sceneBy = (key: (s: Scene) => string, value: string | undefined): Scene | undefined =>
  SCENES.find((s) => key(s) === value);

const two = (n: number): string => String(n).padStart(2, "0");

// All that HA tells about an event, like "12/21/26 17:30:23 1m 17s Object Detection - Animal".
const title = (e: Event, zone: string): string => {
  const at = Temporal.Instant.fromEpochMilliseconds(Math.floor(e.start)).toZonedDateTimeISO(zone);
  const seconds = Math.floor((e.end - e.start) / 1000);
  const minutes = Math.floor(seconds / 60);
  const date = [at.month, at.day, at.year % 100].map(two).join("/");
  const time = [at.hour, at.minute, at.second].map(two).join(":");
  return `${date} ${time} ${minutes ? `${minutes}m ` : ""}${seconds % 60}s ${TITLES[e.kind]}`;
};

const item = (name: string, path: string, extra: Partial<MediaItem> = {}): MediaItem => ({
  title: name,
  media_content_id: `${ROOT}${path}`,
  thumbnail: null,
  ...extra,
});

const browse = (id: string, zone: string): MediaItem => {
  if (id === ROOT)
    return item("UniFi Protect", `/${NVR}:browse`, {
      children: [
        item("All Cameras", `/${NVR}:browse:all`),
        ...SCENES.map((s) =>
          item(s.name, `/${NVR}:browse:${cameraId(s)}`, {
            thumbnail: s.id === settings.offline ? null : `${PICTURE}${s.id}?token=fake`,
          }),
        ),
      ],
    });
  const [, camera, year, month, day] =
    /:browse:([^:]+):all:range:(\d+):(\d+):(\d+)$/.exec(id) ?? [];
  const scene = sceneBy(cameraId, camera);
  if (!scene) throw { code: "browse_media_failed", message: `Unknown media source ${id}` };
  const date = Temporal.PlainDate.from({
    year: Number(year),
    month: Number(month),
    day: Number(day),
  });
  const from = date.toZonedDateTime(zone).epochMilliseconds;
  const to = date.add({ days: 1 }).toZonedDateTime(zone).epochMilliseconds;
  return item(date.toString(), id.slice(ROOT.length), {
    children: EVENTS.get(scene)!
      .filter((e) => e.start >= from && e.start < to)
      .map((e) => item(title(e, zone), `/${NVR}:event:${e.id}`)),
  });
};

const recordingsOf = (scene: Scene): Span[] =>
  settings.recording === "events"
    ? eventRecordings(EVENTS.get(scene)!)
    : [{ start: epochMs(loaded - HISTORY), end: epochMs(Infinity) }];

const wait = (ms: number, signal?: AbortSignal | null): Promise<void> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason as Error);
    });
  });

const video = async (path: string, signal?: AbortSignal | null): Promise<Response> => {
  signal?.throwIfAborted();
  if (settings.network === "slow") await wait(SLOW_MS, signal);
  if (settings.network === "failing") return new Response(null, { status: 500 });
  const [camera, from, to] = path.slice(VIDEO.length).split("/");
  const scene = sceneBy(cameraId, camera);
  if (!scene || !from || !to) return new Response(null, { status: 404 });
  const start = Temporal.Instant.from(from).epochMilliseconds;
  const end = Temporal.Instant.from(to).epochMilliseconds;
  const recording = recordingsOf(scene).find((r) => r.end > start && r.start < end);
  if (!recording) return new Response(null, { status: 404 });
  const keyframe = Math.floor(start / KEYFRAME_MS) * KEYFRAME_MS;
  const span = { start: epochMs(Math.max(keyframe, recording.start)), end: epochMs(end) };
  const file = await encode(scene, span, EVENTS.get(scene)!, signal);
  return new Response(file, { headers: { "content-type": "video/mp4" } });
};

// The page asks HA for the video itself. Everything else goes through `hass`.
const { fetch } = globalThis;
globalThis.fetch = (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input, "http://ha");
  return url.pathname.startsWith(VIDEO) ? video(url.pathname, init?.signal) : fetch(input, init);
};

// Images can only load from a real URL, so these are the pictures themselves.
const urlFor = (path: string): string => {
  const url = new URL(path, "http://ha");
  if (url.pathname.startsWith(PICTURE)) {
    const scene = sceneBy((s) => s.id, url.pathname.slice(PICTURE.length));
    const time = Number(url.searchParams.get("time")) || Temporal.Now.instant().epochMilliseconds;
    if (scene?.id === settings.offline) return path;
    // HA's player adds parameters to the end.
    return scene ? `${still(scene, time, [])}#` : path;
  }
  if (url.pathname.startsWith(THUMBNAIL)) {
    const id = url.pathname.slice(THUMBNAIL.length);
    for (const [scene, events] of EVENTS) {
      const event = events.find((e) => e.id === id);
      if (event) return thumbnail(scene, event, events);
    }
  }
  return path;
};

const entitiesOf = (scene: Scene): FakeEntity[] => {
  const offline = scene.id === settings.offline;
  const device = cameraId(scene);
  const mode = settings.recording === "continuous" ? "always" : "detections";
  return [
    {
      id: scene.id,
      state: offline ? "unavailable" : "recording",
      name: scene.name,
      device,
      platform: "unifiprotect",
      attributes: {
        supported_features: STREAM,
        entity_picture: `${PICTURE}${scene.id}?token=fake`,
      },
    },
    {
      id: `select.${scene.id.split(".")[1]}_recording_mode`,
      state: offline ? "unavailable" : mode,
      device,
      platform: "unifiprotect",
      translationKey: "recording_mode",
    },
  ];
};

// Home Assistant with UniFi Protect cameras. The cards run the same code as with the real one.
// The settings count for the whole page.
export const cameraHass = (language: string, change: Partial<Settings> = {}): HomeAssistant => {
  settings = { recording: "events", network: "fast", ...change };
  const hass = fakeHass({
    language,
    devices: Object.fromEntries(SCENES.map((s) => [cameraId(s), s.name])),
    entities: SCENES.flatMap(entitiesOf),
  });
  const answer = (msg: { type: string; [key: string]: unknown }): unknown => {
    if (msg.type === "media_source/browse_media")
      return browse(String(msg.media_content_id), hass.config.time_zone);
    if (msg.type === "auth/sign_path") {
      const path = String(msg.path);
      return { path: `${path}${path.includes("?") ? "&" : "?"}authSig=fake` };
    }
    switch (msg.type) {
      case "camera/capabilities":
        return { frontend_stream_types: ["web_rtc"] };
      case "camera/webrtc/get_client_config":
        return { configuration: {} };
      case "camera/webrtc/candidate":
        return addCandidate(String(msg.session_id), msg.candidate as RTCIceCandidateInit);
      default:
        return hass.callWS(msg);
    }
  };
  const subscribeMessage = async (
    callback: (event: OfferEvent) => void,
    msg: { type: string; entity_id: string; offer: string },
  ) => {
    const scene = sceneBy((s) => s.id, msg.entity_id);
    if (msg.type !== "camera/webrtc/offer" || !scene)
      throw { code: "unknown_command", message: `The fake HA has no "${msg.type}" command` };
    if (settings.network === "slow") await wait(SLOW_MS);
    if (settings.network === "failing") {
      callback({ type: "error", code: "webrtc_offer_failed", message: "The camera is busy" });
      return () => undefined;
    }
    return answerOffer(scene, msg.offer, callback);
  };
  const fake: HomeAssistant = {
    ...hass,
    callWS: async <T>(msg: { type: string; [key: string]: unknown }) => (await answer(msg)) as T,
    hassUrl: (path = "") => urlFor(path),
  };
  provideContexts(fake, { subscribeMessage });
  return fake;
};
