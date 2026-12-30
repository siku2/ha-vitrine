import { expect, test } from "vitest";
import "./index";

// HA sets these on every card and would overwrite a field with the same name.
const HA_PROPERTIES = ["layout", "preview", "editMode", "isPanel"];

const CARDS = [
  "vitrine-barometer-card",
  "vitrine-camera-card",
  "vitrine-camera-wall-card",
  "vitrine-compass-card",
  "vitrine-power-flow-card",
  "vitrine-spotlight-card",
];

test.each(CARDS)("%s has no fields that HA overwrites", (tag) => {
  const card = document.createElement(tag);
  expect(customElements.get(tag)).toBeDefined();
  expect(HA_PROPERTIES.filter((name) => name in card)).toEqual([]);
});
