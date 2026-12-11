import { expect, test } from "vitest";
import { fakeHass } from "~/testing/hass";
import { stubConfig } from "./wind-stub";

test("prefers the speed and gust sensors of the direction sensor's device", () => {
  const hass = fakeHass({
    language: "en",
    entities: [
      { id: "sensor.airport_speed", state: "3", deviceClass: "wind_speed" },
      { id: "sensor.roof_direction", state: "90", deviceClass: "wind_direction", device: "roof" },
      { id: "sensor.roof_gust", state: "8", deviceClass: "wind_speed", device: "roof" },
      { id: "sensor.roof_speed", state: "4", deviceClass: "wind_speed", device: "roof" },
    ],
    devices: { roof: "Roof" },
  });
  expect(stubConfig(hass)).toEqual({
    direction: "sensor.roof_direction",
    speed: "sensor.roof_speed",
    gust: "sensor.roof_gust",
  });
});

test("falls back to placeholder entities", () => {
  expect(stubConfig(fakeHass({ language: "en" }))).toEqual({
    direction: "sensor.wind_direction",
    speed: "sensor.wind_speed",
  });
});

test("finds a gust sensor by its German name", () => {
  const hass = fakeHass({
    language: "de",
    entities: [
      { id: "sensor.wind_direction", state: "90", deviceClass: "wind_direction" },
      { id: "sensor.wind_boe", state: "8", deviceClass: "wind_speed", name: "Windböe" },
      { id: "sensor.wind_speed", state: "4", deviceClass: "wind_speed" },
    ],
  });
  expect(stubConfig(hass)).toMatchObject({ speed: "sensor.wind_speed", gust: "sensor.wind_boe" });
});
