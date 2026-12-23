import { expect, test } from "vitest";
import { parseConfig } from "./config";

const type = "custom:vitrine-camera-card";

test("needs a camera", () => {
  expect(parseConfig({ type, entity: "camera.garden" }).entity).toBe("camera.garden");
  expect(() => parseConfig({ type })).toThrow("entity");
});
