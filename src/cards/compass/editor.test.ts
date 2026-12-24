import { expect, test } from "vitest";
import { fakeHass } from "~/testing/hass";
import type { CompassEditor } from "./editor";
import "./editor";

type Data = Record<string, unknown>;

// Opens the editor and changes the card's own options, like HA's form does.
const edit = async (config: Data, change: Data): Promise<Data> => {
  const editor = document.createElement("vitrine-compass-editor") as CompassEditor;
  editor.hass = fakeHass({ language: "en" });
  editor.setConfig({ layers: [{ type: "sun" }], ...config });
  document.body.append(editor);
  await editor.updateComplete;
  let result: Data = {};
  editor.addEventListener("config-changed", (e) => {
    result = (e as CustomEvent<{ config: Data }>).detail.config;
  });
  const form = editor.renderRoot.querySelector("ha-form") as unknown as HTMLElement & {
    data: Data;
  };
  const value = { ...form.data, ...change };
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value } }));
  editor.remove();
  return result;
};

test("removes options that the user clears", async () => {
  const config = { header: "none", image: { media_content_id: "media-source://image_upload/abc" } };
  const result = await edit(config, { header: undefined, image: undefined });
  expect(result).toEqual({ layers: [{ type: "sun" }] });
});

test("keeps a picture's URL and leaves out defaults when something else changes", async () => {
  const result = await edit({ image: "/local/house.png" }, { name: "Garden" });
  expect(result).toEqual({
    layers: [{ type: "sun" }],
    image: "/local/house.png",
    name: "Garden",
  });
});
