import { css, html } from "lit";

const ICONS = { error: "mdi:alert-circle-outline", warning: "mdi:alert-outline" };

// Like HA's `ha-alert`.
export const alert = (type: "error" | "warning", title: string, body: unknown) => html`
  <div class="alert ${type}" role="alert">
    <ha-icon icon=${ICONS[type]}></ha-icon>
    <div>
      <div class="alert-title">${title}</div>
      ${body}
    </div>
  </div>
`;

export const alertStyles = css`
  .alert {
    display: flex;
    gap: 12px;
    padding: 8px;
    border-radius: 4px;
    line-height: 20px;
    color: var(--primary-text-color);
  }
  .alert ha-icon {
    flex: none;
  }
  .alert.error {
    background: color-mix(in srgb, var(--error-color) 12%, transparent);
  }
  .alert.error ha-icon {
    color: var(--error-color);
  }
  .alert.warning {
    background: color-mix(in srgb, var(--warning-color) 12%, transparent);
  }
  .alert.warning ha-icon {
    color: var(--warning-color);
  }
  .alert-title {
    font-weight: 500;
  }
  .alert ul {
    margin: 4px 0;
    padding-left: 20px;
  }
`;
