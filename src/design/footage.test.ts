import { describe, expect, it } from "vitest";
import { epochMs } from "~/design/epoch";
import {
  type Detection,
  type DetectionKind,
  nextRecording,
  recordingAt,
  sessions,
  snap,
} from "./footage";

const d = (start: number, end: number, kind: DetectionKind): Detection => ({
  start: epochMs(start * 1000),
  end: epochMs(end * 1000),
  kind,
});

describe("sessions", () => {
  it("joins overlapping and close detections", () => {
    const s = sessions([d(0, 20, "motion"), d(2, 15, "animal"), d(23, 30, "person")]);
    expect(s).toHaveLength(1);
    expect(s[0]!.kinds).toEqual(["person", "animal", "motion"]);
    expect(s[0]!.end).toBe(30_000);
  });

  it("keeps distant detections apart", () => {
    const s = sessions([d(100, 110, "vehicle"), d(0, 10, "motion")]);
    expect(s.map((x) => x.kinds)).toEqual([["motion"], ["vehicle"]]);
  });
});

describe("recordings", () => {
  const recordings = [
    { start: epochMs(0), end: epochMs(10) },
    { start: epochMs(20), end: epochMs(30) },
  ];

  it("finds the recording at a time", () => {
    expect(recordingAt(recordings, 5)).toBe(recordings[0]);
    expect(recordingAt(recordings, 15)).toBeUndefined();
  });

  it("finds the next recording after a gap", () => {
    expect(nextRecording(recordings, 15)).toBe(recordings[1]);
    expect(nextRecording(recordings, 25)).toBeUndefined();
  });

  it("snaps a time in a gap to the closest recording on the side it moved to", () => {
    expect(snap(recordings, 5, 25, 100)).toBe(5);
    expect(snap(recordings, 15, 25, 100)).toBe(0);
    expect(snap(recordings, -2, 25, 100)).toBe(0);
    expect(snap(recordings, 15, 5, 100)).toBe(20);
    expect(snap(recordings, 33, 5, 100)).toBe(20);
    expect(snap(recordings, 35, 25, 100)).toBeNull();
    expect(snap(recordings, 33, 5, 34)).toBeNull();
  });

  it("stops at the first recording", () => {
    expect(snap(recordings, -50, 5, 100)).toBe(0);
    expect(snap([], -50, 5, 100)).toBeNull();
  });

  it("keeps small moves on the recording within the grace", () => {
    expect(snap(recordings, 18, 25, 100, 3)).toBe(20);
    expect(snap(recordings, 12, 5, 100, 3)).toBe(0);
    expect(snap(recordings, 15, 25, 100, 3)).toBe(0);
  });
});
