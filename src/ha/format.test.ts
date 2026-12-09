import { describe, expect, test } from "vitest";
import { PERCENT, POWER } from "~/design/scale";
import { fakeHass } from "~/testing/hass";
import { formatEntity, formatQuantity } from "./format";

const hass = fakeHass({
  language: "en",
  entities: [
    { id: "sensor.power", state: "1234.5", unit: "W" },
    { id: "sensor.broken", state: "unavailable", unit: "W" },
  ],
});

const text = (parts: readonly { value: string }[] | null) =>
  parts
    ?.map((p) => p.value)
    .join("")
    .replace(" ", " ");

describe("formatQuantity", () => {
  test.each([
    [0, "0 W"],
    [-0.4, "0 W"],
    [999.4, "999 W"],
    [999.6, "1.00 kW"],
    [1234, "1.23 kW"],
    [12_345, "12.3 kW"],
    [99_960, "100 kW"],
    [999_600, "1.00 MW"],
    [-1500, "-1.50 kW"],
    [5_000_000_000, "5,000 MW"],
  ])("%d W is %s", (watts, expected) => {
    expect(text(formatQuantity(hass, watts, POWER))).toBe(expected);
  });

  test.each([
    [0.4, "0%"],
    [42.5, "43%"],
    [99.6, "100%"],
  ])("%d %% is %s", (value, expected) => {
    expect(text(formatQuantity(hass, value, PERCENT))).toBe(expected);
  });
});

describe("formatEntity", () => {
  test("formats the state", () => {
    expect(text(formatEntity(hass, "sensor.power"))).toBe("1,234.5 W");
  });

  test("formats another value with the entity's unit", () => {
    expect(text(formatEntity(hass, "sensor.power", 12))).toBe("12 W");
  });

  test("is null without a number", () => {
    expect(formatEntity(hass, "sensor.broken")).toBeNull();
    expect(formatEntity(hass, "sensor.missing")).toBeNull();
  });
});
