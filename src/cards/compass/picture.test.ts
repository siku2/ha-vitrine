import { expect, test, vi } from "vitest";
import type { HomeAssistant } from "~/ha/hass";
import { Picture } from "./picture";

const ID = "media-source://image_upload/abc";
const fake = (callWS: (m: { media_content_id: string }) => Promise<unknown>) =>
  ({ callWS, hassUrl: (path: string) => `https://ha${path}` }) as unknown as HomeAssistant;

test("uses URLs as they are", () => {
  const picture = new Picture(() => {});
  picture.set(
    fake(() => Promise.reject(new Error("not needed"))),
    "/local/house.png",
  );
  expect(picture.url).toBe("/local/house.png");
});

test("asks Home Assistant for the URL of a media item once", async () => {
  const callWS = vi.fn(async () => ({ url: "/api/image/serve/abc/original" }));
  const changed = vi.fn();
  const picture = new Picture(changed);
  const hass = fake(callWS);
  picture.set(hass, ID);
  picture.set(hass, ID);
  await vi.waitFor(() => expect(changed).toHaveBeenCalledOnce());
  expect(picture.url).toBe("https://ha/api/image/serve/abc/original");
  picture.set(hass, ID, true);
  expect(callWS).toHaveBeenCalledOnce();
});

test("ignores an answer for an older picture", async () => {
  const answers = new Map<string, (v: { url: string }) => void>();
  const hass = fake((m) => new Promise((resolve) => answers.set(m.media_content_id, resolve)));
  const picture = new Picture(() => {});
  picture.set(hass, ID);
  picture.set(hass, `${ID}d`);
  answers.get(`${ID}d`)!({ url: "/new" });
  answers.get(ID)!({ url: "/old" });
  await vi.waitFor(() => expect(picture.url).toBe("https://ha/new"));
});

test("tries a failed media item again only when asked to", async () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const callWS = vi.fn(async () => Promise.reject(new Error("starting")));
  const picture = new Picture(() => {});
  const hass = fake(callWS);
  picture.set(hass, ID);
  await vi.waitFor(() => expect(warn).toHaveBeenCalled());
  picture.set(hass, ID);
  expect(callWS).toHaveBeenCalledOnce();
  picture.set(hass, ID, true);
  expect(callWS).toHaveBeenCalledTimes(2);
  warn.mockRestore();
});
