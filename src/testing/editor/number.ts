import { css, html, nothing } from "lit";
import { type SelectorParams, filled, helper, labelText } from "./field";

interface NumberConfig {
  min?: number;
  max?: number;
  step?: number | "any";
  mode?: "box" | "slider";
  unit_of_measurement?: string;
}

const parse = (raw: string): number | undefined =>
  raw === "" || Number.isNaN(Number(raw)) ? undefined : Number(raw);

const input = (p: SelectorParams<NumberConfig | null>, label?: string) => {
  const c = p.config ?? {};
  return html`<input
    type="number"
    inputmode="decimal"
    .value=${typeof p.value === "number" ? String(p.value) : ""}
    min=${c.min ?? nothing}
    max=${c.max ?? nothing}
    step=${c.step ?? 1}
    aria-label=${label ?? nothing}
    @input=${(e: Event) => p.change(parse((e.target as HTMLInputElement).value))}
  />`;
};

// HA uses a slider unless the mode is `box` or the range is open.
export const numberSelector = (p: SelectorParams<NumberConfig | null>) => {
  const c = p.config ?? {};
  if (c.mode === "box" || c.min === undefined || c.max === undefined) {
    return filled(p, input(p), { suffix: c.unit_of_measurement });
  }
  return html`
    <div class="title">${labelText(p)}</div>
    <div class="slider">
      <input
        type="range"
        .value=${typeof p.value === "number" ? String(p.value) : String(c.min)}
        min=${c.min}
        max=${c.max}
        step=${c.step ?? 1}
        aria-label=${p.label}
        @input=${(e: Event) => p.change(parse((e.target as HTMLInputElement).value))}
      />
      <label class="field small"
        >${input(p, p.label)}<span class="suffix">${c.unit_of_measurement ?? nothing}</span></label
      >
    </div>
    ${helper(p.helper)}
  `;
};

export const numberStyles = css`
  .slider {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  input[type="range"] {
    all: revert;
    flex: 1;
    accent-color: var(--primary-color);
  }
  .field.small {
    width: 112px;
    min-height: 40px;
    padding: 0 12px;
  }
  .field.small input {
    font-size: 14px;
  }
`;
