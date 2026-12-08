import { css, html } from "lit";
import { type SelectorParams, helper } from "./field";

// Label on the left and a switch on the right, like HA's `ha-formfield` with `ha-switch`.
export const booleanSelector = (p: SelectorParams<unknown>) => html`
  <label class="switch-row">
    <span>${p.label}</span>
    <input
      type="checkbox"
      role="switch"
      .checked=${p.value === true}
      @change=${(e: Event) => p.change((e.target as HTMLInputElement).checked)}
    />
  </label>
  ${helper(p.helper)}
`;

export const booleanStyles = css`
  .switch-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    min-height: 40px;
    cursor: pointer;
  }
  input[role="switch"] {
    all: unset;
    position: relative;
    flex: none;
    width: 36px;
    height: 14px;
    border-radius: 7px;
    background: var(--switch-unchecked-track-color, var(--disabled-text-color));
    cursor: pointer;
  }
  input[role="switch"]::after {
    content: "";
    position: absolute;
    top: -3px;
    left: -2px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, #fafafa);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    transition: transform 0.15s;
  }
  input[role="switch"]:checked {
    background: color-mix(in srgb, var(--primary-color) 50%, transparent);
  }
  input[role="switch"]:checked::after {
    transform: translateX(18px);
    background: var(--primary-color);
  }
  input[role="switch"]:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 6px;
  }
`;
