import { expect, test } from "vitest";
import type { HomeAssistant } from "./hass";
import { HaError, callWS } from "./ws";

const failing = (reason: unknown) =>
  ({ callWS: () => Promise.reject(reason) }) as unknown as HomeAssistant;

test("turns HA's error into an HaError", async () => {
  const err = await callWS(failing({ code: "not_found", message: "No prefs" }), {
    type: "x",
  }).catch((e: unknown) => e);
  expect(err).toBeInstanceOf(HaError);
  expect(err).toMatchObject({ code: "not_found", message: "No prefs" });
});

test("reads the error out of a lost connection's result", async () => {
  const lost = { type: "result", success: false, error: { code: 3, message: "Connection lost" } };
  await expect(callWS(failing(lost), { type: "x" })).rejects.toMatchObject({ code: 3 });
});

test("passes other errors on", async () => {
  const boom = new TypeError("boom");
  await expect(callWS(failing(boom), { type: "x" })).rejects.toBe(boom);
});
