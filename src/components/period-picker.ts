import { LitElement, css, html } from "lit";
import { pageLanguage } from "~/i18n";
import { type Period, formatPeriod } from "~/design/period";
import { tokens } from "~/design/tokens";

export class PeriodChangeEvent extends Event {
  constructor(readonly period: Period) {
    super("period-change", { bubbles: true, composed: true });
  }
}

// Buttons that select one of `periods`. Fires `period-change` with the new period.
export class VitrinePeriodPicker extends LitElement {
  static properties = { periods: { attribute: false }, selected: {} };
  declare periods: readonly Period[];
  declare selected?: Period;

  constructor() {
    super();
    this.periods = [];
  }

  static styles = [
    tokens,
    css`
      :host {
        display: flex;
        flex: none;
        border: 1px solid var(--vitrine-divider);
        border-radius: 999px;
        overflow: hidden;
      }
      button {
        font: inherit;
        background: none;
        border: none;
        cursor: pointer;
        padding: 2px 12px;
        font-size: var(--ha-font-size-s);
        line-height: 20px;
        color: var(--vitrine-text-secondary);
      }
      button + button {
        border-left: 1px solid var(--vitrine-divider);
      }
      button[aria-pressed="true"] {
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 15%, transparent);
        font-weight: var(--ha-font-weight-medium);
      }
      button:focus-visible {
        outline: 2px solid var(--vitrine-focus);
        outline-offset: -2px;
      }
    `,
  ];

  protected render() {
    return this.periods.map(
      (p) =>
        html`<button aria-pressed=${p === this.selected} @click=${() => this.select(p)}>
          ${formatPeriod(p, pageLanguage())}
        </button>`,
    );
  }

  private select(period: Period): void {
    if (period !== this.selected) this.dispatchEvent(new PeriodChangeEvent(period));
  }
}

if (!customElements.get("vitrine-period-picker"))
  customElements.define("vitrine-period-picker", VitrinePeriodPicker);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-period-picker": VitrinePeriodPicker;
  }
}
