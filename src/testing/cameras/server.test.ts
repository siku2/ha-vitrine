import { expect, test } from "vitest";
import { epochMs } from "~/design/epoch";
import { ProtectClient } from "~/ha/protect/client";
import { HISTORY, SCENES } from "./scenes";
import { cameraHass } from "./server";

const now = Temporal.Now.instant().epochMilliseconds;
const range = { start: epochMs(now - HISTORY), end: epochMs(now) };

test("the client reads the events of every camera", async () => {
  const client = new ProtectClient(cameraHass("en"));
  for (const scene of SCENES) {
    const { sessions, recordings } = await client.load(scene.id, range);
    const kinds = new Set(sessions.flatMap((s) => s.kinds));
    expect([...kinds].sort()).toEqual(Object.keys(scene.kinds).sort());
    expect(recordings.length).toBeGreaterThan(10);
  }
});

test("the client finds a camera that is offline", async () => {
  const [{ id }] = SCENES as [(typeof SCENES)[0]];
  const client = new ProtectClient(cameraHass("en", { offline: id }));
  expect((await client.load(id, range)).sessions).not.toEqual([]);
});

test("a camera that always records has one recording", async () => {
  const client = new ProtectClient(cameraHass("en", { recording: "continuous" }));
  expect((await client.load(SCENES[0]!.id, range)).recordings).toHaveLength(1);
});
