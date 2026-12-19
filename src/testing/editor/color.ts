import { html } from "lit";
import { type SelectorParams, dropdown } from "./field";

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

// "deep-purple" becomes "Deep purple", like HA's English labels.
export const colorLabel = (value: unknown): string => {
  if (typeof value !== "string") return "";
  if (!COLORS.includes(value)) return value;
  const words = value.replaceAll("-", " ");
  return words[0]!.toUpperCase() + words.slice(1);
};

// Theme colors map to `--<name>-color`. Other values are CSS colors.
const cssColor = (c: string): string => (COLORS.includes(c) ? `var(--${c}-color)` : c);

// Like HA, an unset value shows the default color, which is marked in the list. Picking it unsets the value.
export const colorSelector = (p: SelectorParams<{ default_color?: string }>) => {
  const fallback = p.config.default_color;
  const current = typeof p.value === "string" && p.value ? p.value : fallback;
  const prefix = current
    ? html`<span class="swatch" style="background: ${cssColor(current)}"></span>`
    : html`<ha-icon icon="mdi:palette-outline"></ha-icon>`;
  const choices = COLORS.map((c) => ({
    value: c,
    label: c === fallback ? `${colorLabel(c)} (Default)` : colorLabel(c),
  }));
  return dropdown(
    { ...p, value: current },
    choices,
    { prefix, clearable: !p.required && !fallback },
    (value) => p.change(value === fallback ? undefined : value),
  );
};
