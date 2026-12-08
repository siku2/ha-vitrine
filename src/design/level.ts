import { css } from "lit";
import { type CssColor, cssVar, userColor } from "./color";

export const LEVELS = ["ok", "warn", "bad"] as const;

export type Level = (typeof LEVELS)[number];

// A step applies from `value` up to the next step. A color from the config replaces the level's color.
export interface Step {
  value: number;
  level?: Level;
  color?: string;
}

// Each level reads the user's `--vitrine-level-*-color` first, then HA's status colors.
export const levelStyles = css`
  :host {
    --vitrine-level-ok: var(--vitrine-level-ok-color, var(--success-color, #4caf50));
    --vitrine-level-warn: var(--vitrine-level-warn-color, var(--warning-color, #ffa600));
    --vitrine-level-bad: var(--vitrine-level-bad-color, var(--error-color, #db4437));
  }
`;

export const stepColor = (step: Step): CssColor | undefined => {
  if (step.color) return userColor(step.color);
  return step.level ? cssVar(`--vitrine-level-${step.level}`) : undefined;
};

// Steps sorted by value, ascending.
export const sortSteps = (steps: readonly Step[]): Step[] =>
  [...steps].sort((a, b) => a.value - b.value);

// The last step at or below `value`. Values below the first step have none.
export const stepAt = (sorted: readonly Step[], value: number): Step | undefined => {
  let found: Step | undefined;
  for (const s of sorted) if (s.value <= value) found = s;
  return found;
};
