import { expect, test } from "vitest";
import { parseConfig } from "./config";

const wind = { type: "wind", direction: "sensor.d", speed: "sensor.s" };

test("takes layers of different types", () => {
  const c = parseConfig({ type: "custom:vitrine-compass-card", layers: [wind, { type: "sun" }] });
  expect(c.layers.map((l) => l.type)).toEqual(["wind", "sun"]);
});

test("needs at least one layer", () => {
  expect(() => parseConfig({ type: "custom:vitrine-compass-card", layers: [] })).toThrow(
    "layers is required",
  );
});

test("allows only one wind layer", () => {
  expect(() =>
    parseConfig({ type: "custom:vitrine-compass-card", layers: [wind, { type: "sun" }, wind] }),
  ).toThrow("Only one wind layer fits on the compass");
});
