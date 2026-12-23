import type { ReactiveControllerHost } from "lit";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { epochMs } from "~/design/epoch";
import { sessions } from "~/design/footage";
import { Playback } from "./playback";

const NOW = 1_000_000;

const span = (start: number, end: number) => ({ start: epochMs(start), end: epochMs(end) });

const playback = () => {
  const host = { addController: vi.fn(), requestUpdate: vi.fn() };
  const p = new Playback(host as unknown as ReactiveControllerHost);
  p.footage = {
    recordings: [span(100_000, 200_000), span(500_000, 600_000)],
    sessions: sessions([
      { ...span(110_000, 120_000), kind: "person" },
      { ...span(510_000, 520_000), kind: "animal" },
    ]),
  };
  p.sessions = p.footage.sessions;
  p.hostConnected();
  return p;
};

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["requestAnimationFrame", "cancelAnimationFrame", "performance", "setTimeout"],
  });
  vi.spyOn(Temporal.Now, "instant").mockImplementation(() =>
    Temporal.Instant.fromEpochMilliseconds(NOW + Math.round(performance.now())),
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

test("starts live and pauses at the current time", () => {
  const p = playback();
  expect(p.live).toBe(true);
  p.toggle();
  expect([p.at, p.playing, p.showsLive]).toEqual([NOW, false, true]);
  p.toggle();
  expect(p.live).toBe(true);
});

test("plays at the chosen speed", () => {
  const p = playback();
  p.play(110_000);
  p.setSpeed(4);
  vi.advanceTimersByTime(2_000);
  expect(p.at! - 110_000).toBeGreaterThan(7_500);
  expect(p.at! - 110_000).toBeLessThan(8_500);
});

test("skips the gap after a recording and goes live after the last one", () => {
  const p = playback();
  p.play(199_900);
  vi.advanceTimersByTime(500);
  expect(p.at).toBeGreaterThanOrEqual(500_000);
  p.play(599_900);
  vi.advanceTimersByTime(500);
  expect(p.live).toBe(true);
});

test("waits for the video", () => {
  const p = playback();
  p.play(110_000);
  p.wait(true);
  vi.advanceTimersByTime(1_000);
  expect(p.at).toBe(110_000);
});

test("glides from a gap to the recording it was dragged towards", () => {
  const p = playback();
  p.play(150_000);
  p.toggle();
  p.scrub(300_000);
  expect(p.scrubbing).toBe(true);
  p.settle(300_000);
  vi.advanceTimersByTime(400);
  expect(p.at).toBe(500_000);
  expect(p.scrubbing).toBe(false);
});

test("jumps between events and goes live after the last one", () => {
  const p = playback();
  p.jump(-1);
  expect(p.at).toBe(510_000);
  p.jump(-1);
  expect(p.at).toBe(110_000);
  p.jump(1);
  p.jump(1);
  expect(p.live).toBe(true);
});

test("skips only within a recording", () => {
  const p = playback();
  p.skip(-1);
  expect(p.live).toBe(true);
  p.play(530_000);
  p.toggle();
  p.skip(-1);
  expect(p.at).toBe(520_000);
  p.seek(505_000);
  p.skip(-1);
  expect(p.at).toBe(500_000);
  p.skip(-1);
  expect(p.at).toBe(500_000);
  p.seek(595_000);
  p.skip(1);
  expect(p.at).toBe(595_000);
});

test("skips between live and a recording that is still going", () => {
  const p = playback();
  p.footage!.recordings.push(span(NOW - 60_000, NOW + 60_000));
  p.toggle();
  p.skip(-1);
  expect(p.at).toBe(NOW - 10_000);
  p.skip(1);
  expect(p.live).toBe(true);
});

test("stays live when a scrub ends at the current time", () => {
  const p = playback();
  p.scrub(NOW - 5_000);
  p.settle(NOW, 1_000_000);
  expect(p.live).toBe(true);
  expect(p.scrubbing).toBe(false);
});

test("stops waiting when the held live picture changes to a recording", () => {
  const p = playback();
  p.footage!.recordings.push(span(NOW - 60_000, NOW + 60_000));
  p.wait(true);
  p.toggle();
  vi.advanceTimersByTime(3_000);
  p.toggle();
  expect([p.showsLive, p.waiting]).toEqual([false, false]);
});

test("plays when a paused scrub ends live", () => {
  const p = playback();
  p.play(150_000);
  p.toggle();
  p.scrub(NOW);
  expect(p.playing).toBe(false);
  p.settle(NOW);
  expect([p.live, p.playing]).toEqual([true, true]);
});

test("keeps the picked event active while another camera's event overlaps it", () => {
  const p = playback();
  const event = (camera: string, start: number, end: number) => ({
    ...sessions([{ ...span(start, end), kind: "person" }])[0]!,
    camera,
  });
  const list = () => [event("a", 110_000, 120_000), event("b", 110_000, 150_000)];
  p.sessions = list();
  p.pick(p.sessions[0]!);
  expect(p.session?.camera).toBe("a");
  p.sessions = list();
  expect(p.session?.camera).toBe("a");
  p.follow(epochMs(130_000));
  expect(p.session?.camera).toBe("b");
  p.seek(112_000);
  expect(p.session?.camera).toBe("b");
});

test("ends a scrub when the player leaves the page", () => {
  const p = playback();
  p.scrub(150_000);
  p.hostDisconnected();
  expect(p.scrubbing).toBe(false);
});
