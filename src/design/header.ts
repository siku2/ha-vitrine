import { css } from "lit";

// The name, value and secondary line at the top of a card, on HA's type scale like HA's entity card.
export const headerStyles = css`
  .name {
    font-size: var(--ha-font-size-l);
    line-height: 1.5;
    font-weight: var(--ha-font-weight-medium);
    color: var(--vitrine-text-secondary);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .value {
    font-size: var(--ha-font-size-3xl);
    line-height: var(--ha-line-height-condensed);
    font-weight: var(--ha-font-weight-normal);
    color: var(--vitrine-text);
  }
  .value .unit {
    font-size: var(--ha-font-size-l);
    color: var(--vitrine-text-secondary);
  }
  .secondary {
    font-size: var(--ha-font-size-m);
    line-height: 1.4;
    color: var(--vitrine-text-secondary);
  }
`;
