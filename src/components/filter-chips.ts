import { LitElement, type PropertyValues, css, html } from "lit";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";

export interface Chip {
  value: string;
  label: string;
  icon: string;
}

export class FilterChangeEvent extends Event {
  constructor(readonly selected: ReadonlySet<string>) {
    super("filter-change", { bubbles: true, composed: true });
  }
}

// Chips that turn on and off on their own. They only show icons when the labels need more than
// one row. Fires `filter-change` with the new selection.
export class VitrineFilterChips extends LitElement {
  static properties = { chips: { attribute: false }, selected: { attribute: false } };
  declare chips: readonly Chip[];
  declare selected: ReadonlySet<string>;

  private width = 0;
  private observer = new ResizeObserver(() => {
    if (this.clientWidth !== this.width) this.fit();
  });

  constructor() {
    super();
    this.chips = [];
    this.selected = new Set();
  }

  static styles = [
    tokens,
    interactiveStyles,
    css`
      :host {
        display: flex;
        flex-wrap: wrap;
        gap: var(--ha-space-2);
      }
      .chip {
        display: flex;
        align-items: center;
        gap: var(--ha-space-1);
        height: 32px;
        padding: 0 var(--ha-space-3);
        border: 1px solid var(--vitrine-divider);
        border-radius: var(--ha-border-radius-md);
        font-size: var(--ha-font-size-s);
        --mdc-icon-size: 16px;
      }
      .chip[aria-pressed="true"] {
        border-color: transparent;
        background: color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
      ha-icon {
        display: flex;
      }
      :host([compact]) .chip {
        --mdc-icon-size: 20px;
      }
      /* Still there for screen readers. */
      :host([compact]) span {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.observer.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer.disconnect();
  }

  protected updated(changed: PropertyValues<this>): void {
    if (changed.has("chips")) this.fit();
  }

  // Measures with the labels shown. The browser paints only the result.
  private fit(): void {
    this.width = this.clientWidth;
    this.removeAttribute("compact");
    const buttons = [...this.renderRoot.querySelectorAll("button")];
    const compact = buttons.some((b) => b.offsetTop !== buttons[0]?.offsetTop);
    this.toggleAttribute("compact", compact);
    for (const b of buttons) b.title = compact ? (b.textContent?.trim() ?? "") : "";
  }

  private toggle(value: string): void {
    const next = new Set(this.selected);
    if (!next.delete(value)) next.add(value);
    this.dispatchEvent(new FilterChangeEvent(next));
  }

  protected render() {
    return this.chips.map(
      (c) =>
        html`<button
          class="chip interactive"
          aria-pressed=${this.selected.has(c.value)}
          @click=${() => this.toggle(c.value)}
        >
          <ha-icon .icon=${c.icon}></ha-icon><span>${c.label}</span>
        </button>`,
    );
  }
}

if (!customElements.get("vitrine-filter-chips"))
  customElements.define("vitrine-filter-chips", VitrineFilterChips);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-filter-chips": VitrineFilterChips;
  }
}
