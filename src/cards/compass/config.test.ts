import { expect, test } from "vitest";
import { parseConfig } from "./config";
import { parseConfig as parseWindConfig } from "./wind-config";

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

test("keeps the wind card's config as it was", () => {
  const c = parseWindConfig({
    type: "custom:vitrine-wind-card",
    direction: "sensor.d",
    speed: "sensor.s",
    image: "/x.png",
  });
  expect(c).toEqual({
    type: "custom:vitrine-wind-card",
    direction: "sensor.d",
    speed: "sensor.s",
    image: "/x.png",
  });
});
