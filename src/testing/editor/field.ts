import { type TemplateResult, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";

// What each selector template gets from `mock-ha-selector`.
export interface SelectorParams<C = Record<string, unknown>> {
  hass: HomeAssistant;
  config: C;
  value: unknown;
  label: string;
  helper?: string;
  required: boolean;
  context?: Record<string, unknown>;
  change(value: unknown): void;
}

export const labelText = (p: SelectorParams<unknown>): string =>
  p.required ? `${p.label}*` : p.label;

// A field value as text. Objects have no useful text, so they show as empty.
export const plain = (value: unknown): string =>
  typeof value === "string" || typeof value === "number" || typeof value === "boolean"
    ? String(value)
    : "";

export const helper = (text?: string) => (text ? html`<div class="helper">${text}</div>` : nothing);

// HA clears optional fields to `undefined` instead of an empty value.
export const cleared = (p: SelectorParams<unknown>, value: unknown): unknown =>
  (value === "" || (Array.isArray(value) && value.length === 0)) && !p.required ? undefined : value;

interface Parts {
  prefix?: unknown;
  suffix?: unknown;
}

// A filled text field like HA's `ha-textfield`.
export const filled = (
  p: SelectorParams<unknown>,
  control: TemplateResult,
  { prefix, suffix }: Parts = {},
) => html`
  <label class="field">
    ${prefix ? html`<span class="prefix">${prefix}</span>` : nothing}
    <span class="body">
      <span class="label">${labelText(p)}</span>
      ${control}
    </span>
    ${suffix ? html`<span class="suffix">${suffix}</span>` : nothing}
  </label>
  ${helper(p.helper)}
`;

export interface Choice {
  value: string;
  label: string;
}

// A select field like HA's pickers. A current value that isn't a choice gets its own option.
export const dropdown = (
  p: SelectorParams<unknown>,
  choices: Choice[],
  {
    prefix,
    empty = "",
    clearable = !p.required,
  }: { prefix?: unknown; empty?: string; clearable?: boolean } = {},
  pick: (value: unknown) => void = (value) => p.change(value),
) => {
  const current = typeof p.value === "string" ? p.value : "";
  const known = choices.some((c) => c.value === current);
  const change = (e: Event) => pick(cleared(p, (e.target as HTMLSelectElement).value));
  return filled(
    p,
    html`<select @change=${change}>
        ${clearable || !current ? html`<option value="" ?selected=${!current}>${empty}</option>` : nothing}
        ${current && !known ? html`<option value=${current} selected>${current}</option>` : nothing}
        ${choices.map((c) => html`<option value=${c.value} ?selected=${c.value === current}>${c.label}</option>`)}
      </select>
      <ha-icon class="arrow" icon="mdi:menu-down"></ha-icon>`,
    { prefix },
  );
};

export const fieldStyles = css`
  :host {
    display: block;
    color: var(--primary-text-color);
  }
  .field {
    display: flex;
    align-items: center;
    gap: 12px;
    position: relative;
    box-sizing: border-box;
    min-height: 56px;
    padding: 0 12px 0 16px;
    background: var(--input-fill-color);
    border-radius: 4px 4px 0 0;
    box-shadow: inset 0 -1px 0 var(--secondary-text-color);
    cursor: text;
  }
  .field:hover {
    box-shadow: inset 0 -1px 0 var(--primary-text-color);
  }
  .field:focus-within {
    box-shadow: inset 0 -2px 0 var(--primary-color);
  }
  .field:focus-within .label {
    color: var(--primary-color);
  }
  .body {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    padding: 8px 0 6px;
  }
  .label {
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  input,
  select {
    all: unset;
    box-sizing: border-box;
    width: 100%;
    font: inherit;
    font-size: 16px;
    line-height: 24px;
    color: var(--primary-text-color);
    text-overflow: ellipsis;
  }
  select {
    cursor: pointer;
    padding-right: 24px;
  }
  option {
    background: var(--card-background-color);
    color: var(--primary-text-color);
  }
  .prefix,
  .suffix {
    display: flex;
    align-items: center;
    color: var(--secondary-text-color);
  }
  .arrow {
    position: absolute;
    right: 12px;
    pointer-events: none;
    color: var(--secondary-text-color);
  }
  .helper {
    padding: 4px 16px 0;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .title {
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
  }
  .thumb {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    object-fit: cover;
  }
  .swatch {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 1px solid var(--divider-color);
    box-sizing: border-box;
  }
  .icon-button {
    all: unset;
    display: inline-flex;
    padding: 8px;
    border-radius: 50%;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .icon-button:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .icon-button:focus-visible {
    outline: 2px solid var(--primary-color);
  }
  .icon-button[disabled] {
    opacity: 0.38;
    pointer-events: none;
  }
`;
