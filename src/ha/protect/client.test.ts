import { beforeEach, expect, test, vi } from "vitest";
import { epochMs } from "~/design/epoch";
import type { HomeAssistant } from "~/ha/hass";
import { fakeHass } from "~/testing/hass";
import { ProtectClient } from "./client";

const CAMERA = "camera.garden";
const at = (time: string) =>
  epochMs(Temporal.ZonedDateTime.from(`2026-03-10T${time}[Pacific/Auckland]`).epochMilliseconds);
const range = { start: at("00:00"), end: at("12:00") };

let days: number;
let thumbnail: string | null;

const hass = (recording = "detections"): HomeAssistant => ({
  ...fakeHass({
    language: "en",
    devices: { dev: "Garden" },
    entities: [
      { id: CAMERA, state: "idle", device: "dev" },
      { id: "select.garden_recording_mode", state: recording, device: "dev" },
    ],
  }),
  entities: {
    [CAMERA]: { entity_id: CAMERA, device_id: "dev", platform: "unifiprotect" },
    "select.garden_recording_mode": {
      entity_id: "select.garden_recording_mode",
      device_id: "dev",
      translation_key: "recording_mode",
    },
  } as unknown as HomeAssistant["entities"],
  callWS: async <T>(msg: { type: string; media_content_id?: string }) => {
    const item = (title: string, id: string, extra = {}) => ({
      title,
      media_content_id: `media-source://unifiprotect${id}`,
      thumbnail: null,
      ...extra,
    });
    if (msg.media_content_id === "media-source://unifiprotect")
      return item("Protect", "/nvr:browse", {
        children: [
          item("All Cameras", "/nvr:browse:all"),
          item("Garden", "/nvr:browse:cam1", { thumbnail }),
        ],
      }) as T;
    days++;
    return item("Day", "", {
      children: [
        item("03/10/26 10:00:00 20s Object Detection - Person: 90%", "/nvr:event:a"),
        item("03/10/26 10:00:15 0s Motion Event", "/nvr:event:b"),
        item("Something else", "/nvr:event:c"),
      ],
    }) as T;
  },
});

beforeEach(() => {
  days = 0;
  thumbnail = `/api/camera_proxy/${CAMERA}?token=x`;
  vi.spyOn(Temporal.Now, "instant").mockReturnValue(
    Temporal.Instant.fromEpochMilliseconds(range.end),
  );
});

test("reads events and their recordings", async () => {
  const footage = await new ProtectClient(hass()).load(CAMERA, range);
  expect(footage.recordings).toEqual([{ start: at("09:59:56"), end: at("10:00:20") }]);
  expect(footage.sessions).toMatchObject([
    { start: at("10:00:00"), end: at("10:00:20"), kinds: ["person", "motion"] },
  ]);
  expect(footage.sessions[0]!.recording).toEqual(footage.recordings[0]);
});

test("shares a day between loads", async () => {
  const client = new ProtectClient(hass());
  await Promise.all([client.load(CAMERA, range), client.load(CAMERA, range)]);
  expect(days).toBe(1);
});

test("finds a camera without a picture by its name", async () => {
  thumbnail = null;
  const footage = await new ProtectClient(hass()).load(CAMERA, range);
  expect(footage.sessions).toHaveLength(1);
});

test("counts everything until now as recorded for a camera that always records", async () => {
  const footage = await new ProtectClient(hass("always")).load(CAMERA, range);
  const [recording] = footage.recordings;
  expect(footage.sessions[0]!.recording).toBeUndefined();
  expect(recording!.start).toBe(range.start);
  expect(recording!.end).toBeGreaterThan(range.end);
});

test("remembers that a camera always records while it's offline", async () => {
  const client = new ProtectClient(hass("always"));
  await client.load(CAMERA, range);
  client.hass = hass("unavailable");
  const { recordings } = await client.load(CAMERA, range);
  expect(recordings[0]!.start).toBe(range.start);
});
