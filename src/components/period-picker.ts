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
      /* Like HA's button toggle group: filled buttons, the selected one in the primary color. */
      :host {
        display: flex;
        flex: none;
        gap: 2px;
        border-radius: var(--ha-border-radius-pill);
        overflow: hidden;
      }
      button {
        font: inherit;
        font-size: var(--ha-font-size-m);
        font-weight: var(--ha-font-weight-medium);
        height: 32px;
        padding: 0 var(--ha-space-3);
        border: none;
        cursor: pointer;
        outline: none;
        color: var(--ha-color-on-neutral-normal);
        background: var(--ha-color-fill-neutral-normal-resting);
        transition: background-color var(--vitrine-fade);
      }
      button:hover {
        background: var(--ha-color-fill-neutral-normal-hover);
      }
      button[aria-pressed="true"] {
        color: var(--ha-color-on-primary-loud);
        background: var(--ha-color-fill-primary-loud-resting);
      }
      button[aria-pressed="true"]:hover {
        background: var(--ha-color-fill-primary-loud-hover);
      }
      button:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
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
