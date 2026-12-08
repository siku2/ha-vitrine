import { html } from "lit";
import { type SelectorParams, cleared, dropdownArrow, filled } from "./field";
import { has, t } from "./strings";

// HA's theme colors, in the order of its color picker.
const COLORS = [
  "primary",
  "accent",
  "red",
  "pink",
  "purple",
  "deep-purple",
  "indigo",
  "blue",
  "light-blue",
  "cyan",
  "teal",
  "green",
  "light-green",
  "lime",
  "yellow",
  "amber",
  "orange",
  "deep-orange",
  "brown",
  "light-grey",
  "grey",
  "dark-grey",
  "blue-grey",
  "black",
  "white",
];

const colorLabel = (c: string): string => {
  const key = `color.${c}`;
  return has(key) ? t(key) : c;
};

// Theme colors map to `--<name>-color`. Other values are CSS colors.
const cssColor = (c: string): string => (COLORS.includes(c) ? `var(--${c}-color)` : c);

export const formatColor = (value: unknown): string =>
  typeof value === "string" ? colorLabel(value) : "";

export const colorSelector = (p: SelectorParams<unknown>) => {
  const current = typeof p.value === "string" ? p.value : "";
  const custom = current && !COLORS.includes(current);
  const swatch = current
    ? html`<span class="swatch" style="background: ${cssColor(current)}"></span>`
    : html`<ha-icon icon="mdi:palette-outline"></ha-icon>`;
  return filled(
    p,
    html`<select
        @change=${(e: Event) => p.change(cleared(p, (e.target as HTMLSelectElement).value))}
      >
        <option value="" ?selected=${!current}>${t("default_color")}</option>
        ${custom ? html`<option value=${current} selected>${current}</option>` : ""}
        ${COLORS.map((c) => html`<option value=${c} ?selected=${c === current}>${colorLabel(c)}</option>`)}
      </select>
      ${dropdownArrow}`,
    { prefix: swatch },
  );
};
