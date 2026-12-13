import { css } from "lit";

export const tokens = css`
  :host {
    --vitrine-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
    --vitrine-spacing: 16px;
    --vitrine-card-background: var(--ha-card-background, var(--card-background-color));
    --vitrine-text: var(--primary-text-color);
    --vitrine-text-secondary: var(--secondary-text-color);
    --vitrine-divider: var(--divider-color);
    --vitrine-disabled: var(--disabled-text-color);
    --vitrine-focus: var(--primary-color);
    --vitrine-icon-bg-opacity: 0.2;
    --vitrine-hover-opacity: 0.06;
    --vitrine-fade: 180ms ease-out;
  }
`;
