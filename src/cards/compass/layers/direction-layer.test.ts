import { type TemplateResult, render } from "lit";
import { expect, test } from "vitest";
import { fakeHass } from "~/testing/hass";
import { DIRECTION } from "./direction-layer";
import type { LayerHost } from "./layer";

const hass = fakeHass({
  language: "en",
  entities: [
    { id: "sensor.azimuth", state: "115" },
    { id: "sensor.moon", state: "full_moon", icon: "mdi:moon-full" },
  ],
});

type Data = Record<string, unknown>;

const host = { addController() {}, removeController() {}, requestUpdate() {} };

const layer = (more: Data) =>
  DIRECTION.create(host as unknown as LayerHost, {
    type: "direction",
    entity: "sensor.azimuth",
    ...more,
  });

const drawn = (more: Data): HTMLElement => {
  const root = document.createElement("div");
  render(layer(more).overlay?.(hass, () => false) as TemplateResult, root);
  return root;
};

const icon = (more: Data) =>
  drawn(more).querySelector("ha-state-icon") as unknown as { stateObj?: unknown; icon?: string };

test("shows the icon of another entity and updates with it", () => {
  const more = { icon_entity: "sensor.moon" };
  expect(icon(more).stateObj).toBe(hass.states["sensor.moon"]);
  expect(icon(more).icon).toBeUndefined();
  expect(layer(more).entities).toContain("sensor.moon");
});

test("prefers a fixed icon", () => {
  expect(icon({ icon: "mdi:star", icon_entity: "sensor.moon" }).icon).toBe("mdi:star");
  expect(icon({ icon: "mdi:star" }).icon).toBe("mdi:star");
});

test("falls back to the arrow", () => {
  const arrow = drawn({ icon_entity: "sensor.gone" }).querySelector("ha-icon");
  expect(arrow?.getAttribute("icon")).toBe("mdi:navigation");
});

test("tells screen readers what the icon shows", () => {
  const summary = (more: Data) => layer(more).summary(hass);
  expect(summary({ icon_entity: "sensor.moon" })).toBe("sensor.azimuth: ESE, full_moon");
  expect(summary({ icon_entity: "sensor.moon", icon: "mdi:star" })).toBe("sensor.azimuth: ESE");
  expect(summary({ icon_entity: "sensor.azimuth" })).toBe("sensor.azimuth: ESE");
});

test("drops options that an edit made stale", () => {
  const revise = (before: Data, after: Data) => DIRECTION.revise?.(before, after);
  const own = { entity: "sensor.a", icon_entity: "sensor.a", attribute: "heading" };
  expect(revise(own, { ...own, entity: "sensor.b" })).toEqual({
    entity: "sensor.b",
    icon_entity: "sensor.b",
  });
  const other = { entity: "sensor.a", icon_entity: "sensor.moon", icon: "mdi:star" };
  expect(revise(other, { ...other, entity: "sensor.b" })).toEqual({ ...other, entity: "sensor.b" });
  const fixed = { entity: "sensor.a", icon: "mdi:star" };
  expect(revise(fixed, { ...fixed, icon_entity: "sensor.moon" })).toEqual({
    entity: "sensor.a",
    icon_entity: "sensor.moon",
  });
});
