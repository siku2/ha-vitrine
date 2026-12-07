import { html, svg } from "lit";
import type { Quantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";

// Shown when a value can't be calculated. Screen readers announce it as unknown.
const PLACEHOLDER = "-";

export const quantityText = (q: Quantity): string => q.map((p) => p.value).join("");

// Units are in `.unit` elements, so they can be styled apart from the value.
export const quantity = (q: Quantity) =>
  q.map((p) => (p.type === "unit" ? html`<span class="unit">${p.value}</span>` : p.value));

export const missingValue = (hass: HomeAssistant) =>
  html`<span role="img" aria-label=${hass.localize("state.default.unknown")}>${PLACEHOLDER}</span>`;

// The same for SVG `<text>`, which can't contain HTML.
export const svgQuantity = (q: Quantity) =>
  q.map((p) => (p.type === "unit" ? svg`<tspan class="unit">${p.value}</tspan>` : p.value));

export const svgMissingValue = (hass: HomeAssistant) =>
  svg`<tspan role="img" aria-label=${hass.localize("state.default.unknown")}>${PLACEHOLDER}</tspan>`;
