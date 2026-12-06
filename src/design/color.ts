// A CSS color value. Create one with `cssVar`, `shade` or `mix`, or with `userColor` for values from the config.
export type CssColor = string & { readonly cssColor: unique symbol };

export const cssVar = (name: `--${string}`): CssColor => `var(${name})` as CssColor;

// The colors of HA's color picker. Like in HA's own cards, these names refer to the theme variables.
const THEME_COLORS = new Set([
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
]);

// Converts a theme color name or any CSS color from the config.
export const userColor = (value: string): CssColor =>
  (THEME_COLORS.has(value) ? `var(--${value}-color)` : value) as CssColor;

export const mix = (color: CssColor, percent: number): CssColor =>
  `color-mix(in srgb, ${color} ${percent}%, transparent)` as CssColor;

// Lightness and hue offsets in OKLCH. The first entry keeps the base color.
const STEPS: [number, number][] = [
  [0, 0],
  [0.08, 22],
  [-0.05, -14],
  [0.12, 34],
  [-0.08, -24],
  [0.04, 10],
];

const relativeColors = typeof CSS !== "undefined" && CSS.supports("color", "oklch(from red l c h)");

// Returns variation `index` of `color`, for telling apart items that share a color role.
// Browsers without relative color syntax get a lighter or darker mix instead of a hue shift.
export const shade = (color: CssColor, index: number): CssColor => {
  const [l, h] = STEPS[index % STEPS.length]!;
  if (l === 0 && h === 0) return color;
  if (relativeColors) return `oklch(from ${color} calc(l + ${l}) c calc(h + ${h}))` as CssColor;
  const amount = Math.round(Math.abs(l) * 250);
  return `color-mix(in srgb, ${color}, ${l > 0 ? "white" : "black"} ${amount}%)` as CssColor;
};
