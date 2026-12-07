import { html, svg } from "lit";
import type { Quantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";

// Shown when a value can't be calculated. Screen readers announce it as unknown.
const PLACEHOLDER = "-";

const unknown = (hass: HomeAssistant): string => hass.localize("state.default.unknown");

export const quantityText = (q: Quantity): string => q.map((p) => p.value).join("");

// Units are in `.unit` elements, so they can be styled apart from the value.
export const quantity = (hass: HomeAssistant, q: Quantity | null) =>
  q
    ? q.map((p) => (p.type === "unit" ? html`<span class="unit">${p.value}</span>` : p.value))
    : html`<span role="img" aria-label=${unknown(hass)}>${PLACEHOLDER}</span>`;

// For SVG `<text>`, which can't contain HTML.
export const svgQuantity = (hass: HomeAssistant, q: Quantity | null) =>
  q
    ? q.map((p) => (p.type === "unit" ? svg`<tspan class="unit">${p.value}</tspan>` : p.value))
    : svg`<tspan role="img" aria-label=${unknown(hass)}>${PLACEHOLDER}</tspan>`;
