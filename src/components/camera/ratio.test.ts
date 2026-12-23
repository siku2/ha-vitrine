import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { HomeAssistant } from "~/ha/hass";
import { fakeHass } from "~/testing/hass";
import { cameraRatio, measureRatio } from "./ratio";

let images: HTMLImageElement[];
let now: number;

const hass = (id: string, state = "idle"): HomeAssistant => ({
  ...fakeHass({
    language: "en",
    entities: [{ id, state, attributes: { entity_picture: `/api/camera_proxy/${id}?token=x` } }],
  }),
  hassUrl: (path?: string) => path ?? "",
});

beforeEach(() => {
  images = [];
  now = 1_000_000;
  vi.stubGlobal("Image", function () {
    const image = { naturalWidth: 400, naturalHeight: 400 } as HTMLImageElement;
    images.push(image);
    return image;
  });
  vi.spyOn(Temporal.Now, "instant").mockImplementation(() =>
    Temporal.Instant.fromEpochMilliseconds(now),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("waits before it tries a failed picture again", () => {
  const node = document.createElement("div");
  const measure = () => measureRatio(node, hass("camera.a"), "camera.a");
  measure();
  measure();
  expect(images).toHaveLength(1);
  images[0]!.onerror!("");
  measure();
  expect(images).toHaveLength(1);
  now += 60_000;
  measure();
  expect(images).toHaveLength(2);
  images[1]!.onload!(new Event("load"));
  expect(cameraRatio("camera.a")).toBe(1);
});

test("doesn't ask an unavailable camera", () => {
  measureRatio(document.createElement("div"), hass("camera.b", "unavailable"), "camera.b");
  expect(images).toHaveLength(0);
});
