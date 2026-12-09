import { css, html } from "lit";

// A problem the user can fix, shown in the card like HA's own card warnings.
export const warning = (text: string) => html`
  <div class="warning" role="alert">
    <ha-icon icon="mdi:alert-outline"></ha-icon>
    <span>${text}</span>
  </div>
`;

export const warningStyles = css`
  .warning {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 8px;
    border-radius: 4px;
    font-size: 14px;
    line-height: 20px;
    text-align: start;
    color: var(--vitrine-text);
    background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, transparent);
  }
  .warning ha-icon {
    flex: none;
    display: flex;
    color: var(--warning-color, #ffa600);
    --mdc-icon-size: 20px;
  }
`;
