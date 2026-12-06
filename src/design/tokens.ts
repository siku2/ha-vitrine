import { css } from "lit";

export const tokens = css`
  :host {
    --vitrine-radius: var(--ha-card-border-radius, 12px);
    --vitrine-spacing: 16px;
    --vitrine-text: var(--primary-text-color);
    --vitrine-text-secondary: var(--secondary-text-color);
    --vitrine-divider: var(--divider-color);
    --vitrine-disabled: var(--disabled-text-color, #9e9e9e);
    --vitrine-focus: var(--primary-color, #03a9f4);
    --vitrine-weight-medium: var(--ha-font-weight-medium, 500);
    --vitrine-icon-bg-opacity: 0.2;
    --vitrine-hover-opacity: 0.06;
    --vitrine-fade: 180ms ease-out;
  }
`;
