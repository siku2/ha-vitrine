import { render } from "lit";
import { expect, test } from "vitest";
import { tendencyScale } from "~/design/tendency";
import { PRESSURE } from "~/design/units";
import { fakeHass } from "~/testing/hass";
import { trend } from "./trend";

const hass = fakeHass({
  language: "en",
  entities: [
    {
      id: "sensor.pressure",
      state: "1001.30",
      unit: "hPa",
      deviceClass: "atmospheric_pressure",
    },
    { id: "sensor.temperature", state: "21.4", unit: "°C", deviceClass: "temperature" },
    {
      id: "sensor.odd_pressure",
      state: "751.0",
      unit: "torr",
      deviceClass: "atmospheric_pressure",
    },
  ],
});

const scale = tendencyScale({
  units: PRESSURE,
  unit: "hPa",
  period: "3h",
  limits: [0.1, 1.6, 3.6, 6.1],
  alarming: ["falling_quickly"],
});

const text = (result: unknown): string => {
  const el = document.createElement("div");
  render(result, el);
  return el.textContent?.replace(/\s+/g, " ").trim() ?? "";
};

test("a scale for the period adds the tendency", () => {
  const el = document.createElement("div");
  render(
    trend(hass, { entity: "sensor.pressure", current: 1001.3, past: 1005.6, period: "3h", scale }),
    el,
  );
  expect(el.textContent?.replace(/\s+/g, " ").trim()).toBe("Falling quickly · −4.3 hPa in 3h");
  expect(el.querySelector(".alarming")).not.toBeNull();
});

test("a scale for another period only shows the change", () => {
  const line = trend(hass, {
    entity: "sensor.pressure",
    current: 1001.3,
    past: 1000,
    period: "1h",
    scale,
  });
  expect(text(line)).toBe("+1.3 hPa in 1h");
});

test("other sensors round the change like their state", () => {
  const line = trend(hass, {
    entity: "sensor.temperature",
    current: 21.4,
    past: 21.57,
    period: "3h",
  });
  expect(text(line)).toBe("−0.2 °C in 3h");
});

test("shows nothing without a past value", () => {
  const line = trend(hass, {
    entity: "sensor.temperature",
    current: 21.4,
    past: null,
    period: "3h",
  });
  expect(text(line)).toBe("");
});

test("a unit that the scale doesn't know says why the tendency is missing", () => {
  const el = document.createElement("div");
  render(
    trend(hass, { entity: "sensor.odd_pressure", current: 751, past: 754, period: "3h", scale }),
    el,
  );
  expect(el.textContent?.replace(/\s+/g, " ").trim()).toBe("\u22123 torr in 3h");
  expect(el.querySelector(".unsupported")?.getAttribute("aria-label")).toBe(
    "No tendency for the unit torr.",
  );
});
