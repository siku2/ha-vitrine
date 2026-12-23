import { expect, test } from "vitest";
import {
  cameraColors,
  filterFootage,
  joinFootage,
  recordingCameras,
  sliceRecordings,
} from "./cameras";
import { themeColor } from "./color";
import { epochMs } from "./epoch";
import { type DetectionKind, type Footage, sessions } from "./footage";

const span = (start: number, end: number) => ({ start: epochMs(start), end: epochMs(end) });

const footage = (...events: [number, number, DetectionKind][]): Footage => ({
  recordings: events.map(([a, b]) => span(a - 10, b + 10)),
  sessions: sessions(events.map(([a, b, kind]) => ({ ...span(a, b), kind }))),
});

const cameras = new Map([
  ["door", footage([100, 200, "person"], [20_000, 20_100, "motion"])],
  ["yard", footage([150, 300, "animal"])],
]);

test("joins the footage in order", () => {
  const all = joinFootage(cameras);
  expect(all.recordings).toEqual([span(90, 310), span(19_990, 20_110)]);
  expect(all.sessions.map((s) => s.camera)).toEqual(["door", "yard", "door"]);
});

test("finds the cameras that recorded at a time", () => {
  expect(recordingCameras(cameras, 180)).toEqual(["door", "yard"]);
  expect(recordingCameras(cameras, 250)).toEqual(["yard"]);
  expect(recordingCameras(cameras, 1000)).toEqual([]);
});

test("a filter also drops the recordings of other events", () => {
  const door = filterFootage(cameras.get("door")!, new Set(["person"]));
  expect(door.recordings).toEqual([span(90, 210)]);
  expect(filterFootage(cameras.get("yard")!, new Set())).toBe(cameras.get("yard"));
});

test("recordings at the same time share the track", () => {
  const [blue, pink] = [themeColor("blue"), themeColor("pink")];
  const slices = sliceRecordings([
    { color: blue, footage: { recordings: [span(0, 100)], sessions: [] } },
    { color: pink, footage: { recordings: [span(60, 200), span(300, 400)], sessions: [] } },
  ]);
  expect(slices).toEqual([
    { ...span(0, 60), color: blue, row: 0, rows: 1 },
    { ...span(60, 100), color: blue, row: 0, rows: 2 },
    { ...span(60, 100), color: pink, row: 1, rows: 2 },
    { ...span(100, 200), color: pink, row: 0, rows: 1 },
    { ...span(300, 400), color: pink, row: 0, rows: 1 },
  ]);
});

test("cameras without a color get one that nobody picked", () => {
  const [blue, orange, teal] = [themeColor("blue"), themeColor("orange"), themeColor("teal")];
  expect(cameraColors([undefined, undefined])).toEqual([blue, orange]);
  expect(cameraColors([undefined, blue, undefined])).toEqual([orange, blue, teal]);
});
