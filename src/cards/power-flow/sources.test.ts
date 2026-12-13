import { expect, test } from "vitest";
import { fakeHass } from "~/testing/hass";
import { readSoc } from "./sources";

const hass = fakeHass({
  language: "en",
  entities: [
    { id: "sensor.big_soc", state: "80", unit: "%" },
    { id: "sensor.small_soc", state: "20", unit: "%" },
    { id: "sensor.small_capacity", state: "5000", unit: "Wh" },
    { id: "sensor.odd_capacity", state: "5", unit: "Ah" },
    { id: "sensor.gone_soc", state: "unavailable" },
  ],
});

test("weights batteries by capacity, from a number or a sensor", () => {
  const soc = [
    { entity: "sensor.big_soc", capacity: 15 },
    { entity: "sensor.small_soc", capacity: "sensor.small_capacity" },
  ];
  expect(readSoc(hass, soc)).toBeCloseTo((80 * 15 + 20 * 5) / 20);
});

test("counts batteries equally when one capacity is missing or unreadable", () => {
  const soc = [
    { entity: "sensor.big_soc", capacity: 15 },
    { entity: "sensor.small_soc", capacity: "sensor.odd_capacity" },
  ];
  expect(readSoc(hass, soc)).toBe(50);
  expect(readSoc(hass, [{ entity: "sensor.big_soc" }, { entity: "sensor.small_soc" }])).toBe(50);
});

test("leaves out an unavailable battery without losing the other weights", () => {
  const soc = [
    { entity: "sensor.big_soc", capacity: 15 },
    { entity: "sensor.small_soc", capacity: "sensor.small_capacity" },
    { entity: "sensor.gone_soc", capacity: "sensor.gone_capacity" },
  ];
  expect(readSoc(hass, soc)).toBeCloseTo((80 * 15 + 20 * 5) / 20);
});
