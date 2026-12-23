import { expect, test } from "vitest";
import { parseConfig } from "./config";

const type = "custom:vitrine-camera-card";

test("needs a camera", () => {
  expect(parseConfig({ type, entity: "camera.garden" }).entity).toBe("camera.garden");
  expect(() => parseConfig({ type })).toThrow("entity");
});

test("takes a crop", () => {
  const crop = (c: object) => parseConfig({ type, entity: "camera.garden", crop: c }).crop;
  expect(crop({ left: 45 })).toEqual({ left: 45 });
  expect(crop({ left: 0, top: 0 })).toBeUndefined();
  // The form can set this. An error would close the visual editor.
  expect(crop({ left: 90, right: 90 })).toEqual({ left: 90, right: 90 });
  expect(() => crop({ middle: 5 })).toThrow("middle");
});
