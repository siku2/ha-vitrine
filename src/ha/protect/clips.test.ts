import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { epochMs } from "~/design/epoch";
import { ProtectClips, cutChunk } from "./clips";

const NOW = 600_000;
const span = (start: number, end: number) => ({ start: epochMs(start), end: epochMs(end) });

test("cuts a finished recording from its start", () => {
  const recordings = [span(45_500, 130_200)];
  expect(cutChunk(recordings, epochMs(50_000), NOW)).toEqual(span(45_000, 106_000));
  expect(cutChunk(recordings, epochMs(110_000), NOW)).toEqual(span(105_000, 131_000));
  expect(cutChunk(recordings, epochMs(140_000), NOW)).toBeUndefined();
});

test("keeps the chunks of an ongoing recording when its start moves", () => {
  const at = epochMs(200_000);
  const chunk = span(180_000, 240_000);
  expect(cutChunk([span(10_000, NOW + 1_000)], at, NOW)).toEqual(chunk);
  expect(cutChunk([span(37_000, NOW + 1_000)], at, NOW)).toEqual(chunk);
});

test("asks only for video that is already recorded", () => {
  const recordings = [span(0, NOW + 1_000_000)];
  const now = NOW + 25_000;
  expect(cutChunk(recordings, epochMs(NOW + 12_000), now)).toEqual(
    span(NOW + 10_000, NOW + 20_000),
  );
  expect(cutChunk(recordings, epochMs(NOW + 22_000), now)).toBeUndefined();
});

describe("downloads", () => {
  const one = span(0, 10_000);
  const two = span(20_000, 30_000);
  let answers: Map<string, () => void>;
  let aborted: string[];
  const revoked = vi.fn();

  beforeEach(() => {
    answers = new Map();
    aborted = [];
    revoked.mockClear();
    vi.stubGlobal("fetch", (url: string, { signal }: { signal: AbortSignal }) => {
      const { promise, resolve, reject } = Promise.withResolvers<unknown>();
      answers.set(url, () => resolve({ ok: true, blob: async () => url }));
      signal.addEventListener("abort", () => {
        aborted.push(url);
        reject(new Error("aborted"));
      });
      return promise;
    });
    vi.stubGlobal("URL", { createObjectURL: (blob: string) => blob, revokeObjectURL: revoked });
  });

  afterEach(() => vi.unstubAllGlobals());

  const clips = () => new ProtectClips(async (s) => String(s.start));
  const settled = () => new Promise((r) => setTimeout(r));

  test("shares a prefetched download and stops the others", async () => {
    const c = clips();
    c.prefetch(two);
    const first = c.load(one);
    first.catch(() => undefined);
    await settled();
    expect(aborted).toEqual([]);
    const second = c.load(two);
    await settled();
    await expect(first).rejects.toThrow("aborted");
    answers.get("20000")!();
    await expect(second).resolves.toBe("20000");
  });

  test("keeps the last clips and frees all on release", async () => {
    const c = clips();
    for (let i = 0; i < 5; i++) {
      const url = c.load(span(i * 1000, i * 1000 + 500));
      await settled();
      answers.get(String(i * 1000))!();
      await url;
    }
    await settled();
    expect(revoked.mock.calls).toEqual([["0"]]);
    c.release();
    await settled();
    expect(revoked).toHaveBeenCalledTimes(5);
  });

  test("keeps fewer clips per player when there are many", async () => {
    const players = [clips(), clips(), clips(), clips()];
    for (const [n, c] of players.entries())
      for (let i = 0; i < 3; i++) {
        const at = n * 100_000 + i * 1000;
        const url = c.load(span(at, at + 500));
        await settled();
        answers.get(String(at))!();
        await url;
      }
    await settled();
    expect(revoked.mock.calls.flat()).toContain("300000");
    expect(revoked.mock.calls.flat()).not.toContain("301000");
    for (const c of players) c.release();
    await settled();
    expect(revoked).toHaveBeenCalledTimes(12);
  });
});
