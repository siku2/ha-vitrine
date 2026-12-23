import { expect, test } from "vitest";
import { themeColor } from "~/design/color";
import { parseConfig } from "./config";

const type = "custom:vitrine-camera-wall-card";

test("reads theme colors", () => {
  const cameras = [{ entity: "camera.garden", color: "teal", icon: "mdi:flower" }];
  expect(parseConfig({ type, cameras }).cameras).toEqual([
    { ...cameras[0], color: themeColor("teal") },
  ]);
});

test("takes a list of cameras", () => {
  const cameras = [{ entity: "camera.garden" }, { entity: "camera.door", crop: { left: 45 } }];
  expect(parseConfig({ type, cameras }).cameras).toEqual(cameras);
  // The form adds a row before its camera is picked.
  expect(parseConfig({ type, cameras: [...cameras, {}] }).cameras).toEqual(cameras);
  expect(() => parseConfig({ type })).toThrow("cameras");
});
