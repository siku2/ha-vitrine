import { css } from "lit";
import { type CssColor, cssVar, userColor } from "./color";

export const ENERGY_ROLES = ["solar", "grid", "battery", "consumer"] as const;

export type EnergyRole = (typeof ENERGY_ROLES)[number];

export type EnergyColors = Partial<Record<EnergyRole, string>>;

// Each role reads the user's `--vitrine-*-color` first, then HA's energy colors.
export const energyStyles = css`
  :host {
    --vitrine-energy-solar: var(--vitrine-solar-color, var(--energy-solar-color, #ff9800));
    --vitrine-energy-grid: var(--vitrine-grid-color, var(--energy-grid-consumption-color, #488fc2));
    --vitrine-energy-battery: var(
      --vitrine-battery-color,
      var(--energy-battery-out-color, #4db6ac)
    );
    --vitrine-energy-consumer: var(--vitrine-consumer-color, var(--primary-text-color));
  }
`;

export const energyColor = (role: EnergyRole): CssColor => cssVar(`--vitrine-energy-${role}`);

// Applies config overrides on top of the theme. Roles without an override fall back to `energyStyles`.
export const applyEnergyColors = (host: HTMLElement, colors: EnergyColors | undefined): void => {
  for (const role of ENERGY_ROLES) {
    const color = colors?.[role];
    if (color) host.style.setProperty(`--vitrine-energy-${role}`, userColor(color));
    else host.style.removeProperty(`--vitrine-energy-${role}`);
  }
};
