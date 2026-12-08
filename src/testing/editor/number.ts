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

// HA uses a slider unless the mode is `box` or the range is open.
export const numberSelector = (p: SelectorParams<NumberConfig | null>) => {
  const c = p.config ?? {};
  const value = typeof p.value === "number" ? String(p.value) : "";
  const change = (e: Event) => p.change(parse((e.target as HTMLInputElement).value));
  const box = (attrs: { label: boolean }) => {
    const control = html`<input
      type="number"
      inputmode="decimal"
      .value=${value}
      min=${c.min ?? nothing}
      max=${c.max ?? nothing}
      step=${c.step ?? 1}
      aria-label=${attrs.label ? nothing : p.label}
      @input=${change}
    />`;
    return attrs.label
      ? filled(p, control, { suffix: c.unit_of_measurement })
      : html`<label class="field small"
          >${control}<span class="suffix">${c.unit_of_measurement ?? nothing}</span></label
        >`;
  };
  const slider = c.mode !== "box" && c.min !== undefined && c.max !== undefined;
  if (!slider) return box({ label: true });
  return html`
    <div class="title">${labelText(p)}</div>
    <div class="slider">
      <input
        type="range"
        .value=${value || String(c.min)}
        min=${c.min ?? nothing}
        max=${c.max ?? nothing}
        step=${c.step === "any" ? "any" : (c.step ?? 1)}
        aria-label=${p.label}
        @input=${change}
      />
      ${box({ label: false })}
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
