import { css } from "lit";
import { type CssColor, cssVar } from "./color";

export const LEVELS = ["good", "fair", "poor"] as const;

export type Level = (typeof LEVELS)[number];

// A step applies from `from` up to the next step. A color from the config replaces the level's color.
export interface Step {
  from: number;
  level?: Level;
  color?: CssColor;
}

// Each level reads the user's `--vitrine-level-*-color` first, then HA's status colors.
export const levelStyles = css`
  :host {
    --vitrine-level-good: var(--vitrine-level-good-color, var(--success-color));
    --vitrine-level-fair: var(--vitrine-level-fair-color, var(--warning-color));
    --vitrine-level-poor: var(--vitrine-level-poor-color, var(--error-color));
  }
`;

export const stepColor = (step: Step): CssColor | undefined => {
  if (step.color) return step.color;
  return step.level ? cssVar(`--vitrine-level-${step.level}`) : undefined;
};

// Steps sorted by value, ascending.
export const sortSteps = (steps: readonly Step[]): Step[] =>
  [...steps].sort((a, b) => a.from - b.from);

// The last step at or below `value`. Values below the first step have none.
export const stepAt = (sorted: readonly Step[], value: number): Step | undefined => {
  let found: Step | undefined;
  for (const s of sorted) if (s.from <= value) found = s;
  return found;
};
