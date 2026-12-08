import { css, html, nothing } from "lit";
import { type SelectorParams, cleared, dropdownArrow, filled, helper, labelText } from "./field";

type Option = string | { value: string; label: string; description?: string };

interface SelectConfig {
  options: Option[];
  multiple?: boolean;
  mode?: "list" | "dropdown" | "box";
}

const normalize = (o: Option) => (typeof o === "string" ? { value: o, label: o } : o);

export const formatOption = (config: SelectConfig, value: unknown): string =>
  config.options.map(normalize).find((o) => o.value === value)?.label ?? String(value ?? "");

// HA picks a list for multiple values and short option lists, unless a mode is set.
const modeOf = (c: SelectConfig): "list" | "dropdown" | "box" =>
  c.mode ?? (c.multiple || c.options.length < 6 ? "list" : "dropdown");

const list = (p: SelectorParams<SelectConfig>) => {
  const options = p.config.options.map(normalize);
  if (p.config.multiple) {
    const values = Array.isArray(p.value) ? (p.value as string[]) : [];
    // Like HA, a checked option goes to the end. The order follows the clicks.
    const toggle = (value: string) => (e: Event) => {
      const checked = (e.target as HTMLInputElement).checked;
      p.change(
        checked ? [...values.filter((v) => v !== value), value] : values.filter((v) => v !== value),
      );
    };
    return html`<div class="title">${labelText(p)}</div>
      ${options.map(
        (o) =>
          html`<label class="choice">
            <input
              type="checkbox"
              .checked=${values.includes(o.value)}
              @change=${toggle(o.value)}
            />${o.label}
          </label>`,
      )}
      ${helper(p.helper)}`;
  }
  return html`<div class="title" role="presentation">${labelText(p)}</div>
    <div role="radiogroup" aria-label=${p.label}>
      ${options.map(
        (o) =>
          html`<label class="choice">
            <input
              type="radio"
              .checked=${p.value === o.value}
              @change=${() => p.change(o.value)}
            />${o.label}
          </label>`,
      )}
    </div>
    ${helper(p.helper)}`;
};

const box = (p: SelectorParams<SelectConfig>) => {
  const options = p.config.options.map(normalize);
  return html`<div class="title">${labelText(p)}</div>
    <div
      role="radiogroup"
      aria-label=${p.label}
      class="boxes"
      style="--columns: ${Math.min(options.length, 3)}"
    >
      ${options.map(
        (o) =>
          html`<label class="box ${p.value === o.value ? "checked" : ""}">
            <input
              type="radio"
              .checked=${p.value === o.value}
              @change=${() => p.change(o.value)}
            />
            <span class="box-text">
              <span>${o.label}</span>
              ${o.description ? html`<span class="description">${o.description}</span>` : nothing}
            </span>
          </label>`,
      )}
    </div>
    ${helper(p.helper)}`;
};

const dropdown = (p: SelectorParams<SelectConfig>) => {
  const current = typeof p.value === "string" ? p.value : "";
  const change = (e: Event) => p.change(cleared(p, (e.target as HTMLSelectElement).value));
  return filled(
    p,
    html`<select @change=${change}>
        ${p.required && current ? nothing : html`<option value="" ?selected=${!current}></option>`}
        ${p.config.options
          .map(normalize)
          .map(
            (o) =>
              html`<option value=${o.value} ?selected=${o.value === current}>${o.label}</option>`,
          )}
      </select>
      ${dropdownArrow}`,
  );
};

export const selectSelector = (p: SelectorParams<SelectConfig>) => {
  const mode = modeOf(p.config);
  // Multiple values in a dropdown are shown as a list here, HA uses chips.
  if (mode === "list" || p.config.multiple) return list(p);
  return mode === "box" ? box(p) : dropdown(p);
};

export const selectStyles = css`
  .choice {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 40px;
    cursor: pointer;
  }
  .choice input,
  .box input {
    all: revert;
    width: 18px;
    height: 18px;
    margin: 0 2px;
    accent-color: var(--primary-color);
  }
  .boxes {
    display: grid;
    grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
    gap: 12px;
  }
  .box {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 12px;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-card-border-radius, 12px);
    cursor: pointer;
  }
  .box.checked {
    border-color: var(--primary-color);
    box-shadow: inset 0 0 0 1px var(--primary-color);
  }
  .box-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .description {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
`;
