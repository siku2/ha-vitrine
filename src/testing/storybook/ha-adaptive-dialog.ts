import "@home-assistant/webawesome/dist/components/dialog/dialog.js";
import "@home-assistant/webawesome/dist/components/drawer/drawer.js";
import "@home-assistant/webawesome/dist/styles/utilities/scroll-lock.css";
import { LitElement, css, html } from "lit";
import "./ha-icon-button";

const PHONE = "(max-width: 870px), (max-height: 500px)";

class HaDialogHeader extends LitElement {
  static styles = css`
    :host {
      display: block;
    }
    .bar {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: 0 var(--ha-space-1);
    }
    @media (min-width: 450px) and (min-height: 500px) {
      .bar {
        padding: 0 var(--ha-space-2);
      }
    }
    .content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
      min-height: var(--ha-space-12);
      padding: 10px var(--ha-space-1);
      overflow: hidden;
      white-space: nowrap;
    }
    .title {
      height: calc(var(--ha-font-size-xl) + var(--ha-space-1));
      font-size: var(--ha-font-size-xl);
      font-weight: var(--ha-font-weight-medium);
      line-height: var(--ha-line-height-condensed);
      color: var(--primary-text-color);
    }
    .actions {
      display: flex;
      flex: none;
      min-width: var(--ha-space-2);
    }
  `;

  protected render() {
    return html`<div class="bar">
      <slot name="navigationIcon"></slot>
      <div class="content">
        <div class="title"><slot name="title"></slot></div>
      </div>
      <div class="actions"><slot name="actionItems"></slot></div>
    </div>`;
  }
}

// HA's dialog on large screens and its bottom sheet on small ones. Like in HA, the choice is made
// when it opens.
class HaAdaptiveDialog extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    width: { reflect: true },
    accessibleLabel: { attribute: false },
  };
  declare open: boolean;
  declare width: "medium" | "large" | "full";
  declare accessibleLabel?: string;

  private sheet = matchMedia(PHONE).matches;

  constructor() {
    super();
    this.open = false;
    this.width = "medium";
  }

  private onHidden = (e: Event): void => {
    // Menus inside fire it too.
    if (e.eventPhase !== Event.AT_TARGET) return;
    this.open = false;
    this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));
  };

  static styles = css`
    wa-dialog {
      --full-width: min(95vw, var(--safe-width));
      --width: min(var(--ha-dialog-width-md, 580px), var(--full-width));
      --spacing: 0;
      --show-duration: 200ms;
      --hide-duration: 200ms;
      --wa-color-surface-raised: var(--ha-dialog-surface-background, var(--card-background-color));
      --wa-panel-border-radius: var(--ha-border-radius-3xl);
      max-width: var(--safe-width);
    }
    :host([width="large"]) wa-dialog {
      --width: min(var(--ha-dialog-width-lg, 1024px), var(--full-width));
    }
    :host([width="full"]) wa-dialog {
      --width: var(--full-width);
    }
    wa-dialog::part(dialog) {
      display: flex;
      flex-direction: column;
      min-width: var(--width);
      max-width: var(--width);
      max-height: var(--ha-dialog-max-height, calc(var(--safe-height) - var(--ha-space-20)));
      margin-top: var(--dialog-surface-margin-top, auto);
      overflow: hidden;
      color: var(--primary-text-color);
      box-shadow: var(--wa-shadow-l);
      transition: var(--ha-dialog-width-transition, none);
    }
    wa-dialog::part(dialog)::backdrop,
    wa-drawer::part(dialog)::backdrop {
      backdrop-filter: var(--ha-dialog-scrim-backdrop-filter);
      background-color: transparent;
    }
    wa-dialog::part(body) {
      display: flex;
      flex-direction: column;
      max-width: 100%;
      padding: 0;
      overflow: hidden;
    }
    wa-drawer {
      --wa-color-surface-raised: transparent;
      --spacing: 0;
      --size: var(--ha-bottom-sheet-height, auto);
      --show-duration: 300ms;
      --hide-duration: 300ms;
    }
    wa-drawer::part(dialog) {
      align-items: center;
      max-height: min(var(--ha-bottom-sheet-max-height, 90dvh), calc(100dvh - 48px));
    }
    wa-drawer::part(body) {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      border-radius: var(--ha-border-radius-2xl) var(--ha-border-radius-2xl) 0 0;
      background-color: var(--ha-dialog-surface-background, var(--card-background-color));
    }
    .handle {
      position: absolute;
      top: 6px;
      left: calc(50% - 20px);
      z-index: 1;
      width: 40px;
      height: 4px;
      border-radius: var(--ha-border-radius-md);
      background: var(--divider-color);
    }
    .body {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
      overflow: auto;
      scrollbar-color: var(--scrollbar-thumb-color) transparent;
      scrollbar-width: thin;
    }
    @media (prefers-reduced-motion: reduce) {
      wa-dialog,
      wa-drawer {
        --show-duration: 1ms;
        --hide-duration: 1ms;
      }
    }
  `;

  protected render() {
    const content = html`<ha-dialog-header>
        <slot name="headerNavigationIcon" slot="navigationIcon"></slot>
        <slot name="headerTitle" slot="title"></slot>
        <slot name="headerActionItems" slot="actionItems"></slot>
      </ha-dialog-header>
      <div class="body"><slot></slot></div>`;
    return this.sheet
      ? html`<wa-drawer
          placement="bottom"
          without-header
          light-dismiss
          .open=${this.open}
          .label=${this.accessibleLabel ?? ""}
          @wa-after-hide=${this.onHidden}
        >
          <div class="handle"></div>
          ${content}
        </wa-drawer>`
      : html`<wa-dialog
          without-header
          light-dismiss
          .open=${this.open}
          .label=${this.accessibleLabel ?? ""}
          @wa-after-hide=${this.onHidden}
        >
          ${content}
        </wa-dialog>`;
  }
}

customElements.define("ha-dialog-header", HaDialogHeader);
customElements.define("ha-adaptive-dialog", HaAdaptiveDialog);
