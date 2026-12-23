import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { cutChunk } from "./client";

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
