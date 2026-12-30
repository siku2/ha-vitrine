import { expect, test } from "vitest";
import { parseConfig } from "./config";

const type = "custom:vitrine-compass-card";
const wind = { type: "wind", direction: "sensor.d", speed: "sensor.s" };
const sun = { type: "sun" };

test("takes layers of different types", () => {
  const c = parseConfig({ type, layers: [wind, sun] });
  expect(c.layers.map((l) => l.type)).toEqual(["wind", "sun"]);
});

test("needs at least one layer", () => {
  expect(() => parseConfig({ type, layers: [] })).toThrow("layers is required");
});

test("allows only one wind and one sun layer", () => {
  expect(() => parseConfig({ type, layers: [wind, sun, wind] })).toThrow(
    "The compass takes only one wind layer",
  );
  expect(() => parseConfig({ type, layers: [sun, sun] })).toThrow("only one sun layer");
});

test("takes layer values and entities in the footer", () => {
  const footer = ["sun.sunset", { entity: "sensor.rain", name: "Rain" }, "wind.gust"];
  expect(parseConfig({ type, footer, layers: [wind, sun] }).footer).toEqual(footer);
});

test("names the valid layer values", () => {
  expect(() => parseConfig({ type, footer: ["wind.gusts"], layers: [wind] })).toThrow(
    /footer\[0\] must be .*wind\.gust/,
  );
});

test("needs the layers that the header and footer name", () => {
  expect(() => parseConfig({ type, header: "wind", layers: [sun] })).toThrow(
    "header needs a wind layer",
  );
  expect(() => parseConfig({ type, footer: ["sun.sunrise"], layers: [wind] })).toThrow(
    "footer[0] needs a sun layer",
  );
});

test("can hide the header and the footer", () => {
  const c = parseConfig({ type, header: "none", footer: "none", layers: [sun] });
  expect([c.header, c.footer]).toEqual(["none", "none"]);
});

test("takes a direction layer for any entity with a bearing", () => {
  const direction = { type: "direction", entity: "sensor.pan", track: "24h" };
  const c = parseConfig({ type, header: "direction", layers: [direction] });
  expect(c.layers[0]).toEqual(direction);
});

test("takes several direction layers that the header and footer name by ID", () => {
  const camera = { type: "direction", entity: "sensor.pan" };
  const moon = { type: "direction", id: "moon", entity: "sensor.moon_azimuth" };
  const card = { type, header: "moon", footer: ["moon.bearing", "direction.bearing"] };
  expect(parseConfig({ ...card, layers: [camera, moon] })).toMatchObject(card);
  expect(() => parseConfig({ ...card, layers: [camera] })).toThrow("header needs a moon layer");
  expect(() => parseConfig({ type, layers: [moon, moon] })).toThrow(
    "layers[1].id must be different",
  );
  for (const id of ["sun", "none"])
    expect(() => parseConfig({ type, layers: [{ ...moon, id }] })).toThrow(
      `layers[0].id must not be ${id}`,
    );
});

test("takes a picture as a URL or from the media field", () => {
  const image = {
    media_content_id: "media-source://image_upload/abc",
    media_content_type: "image/png",
    metadata: { title: "house.png", navigateIds: [{}] },
  };
  const parsed = (value: unknown) => parseConfig({ type, image: value, layers: [sun] }).image;
  expect(parsed("/local/house.png")).toBe("/local/house.png");
  expect(parsed(image)).toBe("media-source://image_upload/abc");
  expect(parsed({ media_content_type: "" })).toBeUndefined();
});

test("needs a header for a name", () => {
  expect(() => parseConfig({ type, name: "Garden", header: "none", layers: [sun] })).toThrow(
    "name needs a header",
  );
});

test("rejects a typo in a layer option", () => {
  expect(() => parseConfig({ type, layers: [{ ...wind, gusts: "sensor.g" }] })).toThrow(
    "layers[0].gusts is not a known option",
  );
});
