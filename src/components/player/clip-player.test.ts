import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { epochMs } from "~/design/epoch";
import { type Clips, type Frame, type VitrineClipPlayer } from "./clip-player";
import "./clip-player";

const recording = { start: epochMs(0), end: epochMs(60_000) };
const frame: Frame = {
  at: epochMs(10_000),
  playing: false,
  speed: 1,
  scrubbing: false,
  seeks: 0,
  muted: true,
  volume: 1,
};

let made: { release: ReturnType<typeof vi.fn>; fail: (err: Error) => void }[];
let player: VitrineClipPlayer;

const open = (): Clips => {
  let fail: (err: Error) => void = () => undefined;
  const load = () => {
    const { promise, reject } = Promise.withResolvers<string>();
    fail = reject;
    return promise;
  };
  const release = vi.fn(() => fail(new Error("aborted")));
  made.push({ release, fail: (err) => fail(err) });
  return { chunkAt: () => recording, load, prefetch: vi.fn(), release };
};
const settled = async () => {
  await new Promise((r) => setTimeout(r));
  await player.updateComplete;
};
const message = () => player.renderRoot.querySelector(".message");

beforeEach(async () => {
  made = [];
  player = document.createElement("vitrine-clip-player");
  Object.assign(player, { frame, recordings: [recording], open });
  document.body.append(player);
  await settled();
});

afterEach(() => player.remove());

test("frees its downloads when it leaves the page and starts again when it returns", async () => {
  expect(made).toHaveLength(1);
  player.remove();
  await settled();
  expect(made[0]!.release).toHaveBeenCalledOnce();
  document.body.append(player);
  await settled();
  expect(made).toHaveLength(2);
  expect(message()).toBeNull();
});

test("says when a download fails, until the next jump", async () => {
  made[0]!.fail(new Error("500"));
  await settled();
  expect(message()).not.toBeNull();
  player.frame = { ...frame, seeks: 1 };
  await settled();
  expect(message()).toBeNull();
});
