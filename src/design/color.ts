// A CSS color value. Create one with `cssVar`, `themeColor`, `shade` or `mix`. Config colors come from the `color` schema.
export type CssColor = string & { readonly cssColor: unique symbol };

export const cssVar = (name: `--${string}`): CssColor => `var(${name})` as CssColor;

// The colors of HA's color picker. Like in HA's own cards, these names refer to the theme variables.
export const THEME_COLORS = [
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
] as const;

export type ThemeColor = (typeof THEME_COLORS)[number];

export const isThemeColor = (value: string): value is ThemeColor =>
  (THEME_COLORS as readonly string[]).includes(value);

export const themeColor = (name: ThemeColor): CssColor => cssVar(`--${name}-color`);

// `percent` of `color`, the rest `base`.
export const mix = (color: CssColor, percent: number, base?: CssColor): CssColor =>
  `color-mix(in srgb, ${color} ${percent}%, ${base ?? "transparent"})` as CssColor;

// Lightness and hue offsets in OKLCH. The first entry keeps the base color.
const STEPS: [number, number][] = [
  [0, 0],
  [0.08, 22],
  [-0.05, -14],
  [0.12, 34],
  [-0.08, -24],
  [0.04, 10],
];

// Returns variation `index` of `color`, for telling apart items that share a color role.
export const shade = (color: CssColor, index: number): CssColor => {
  const [l, h] = STEPS[index % STEPS.length]!;
  if (l === 0 && h === 0) return color;
  return `oklch(from ${color} calc(l + ${l}) c calc(h + ${h}))` as CssColor;
};
