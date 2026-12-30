import { LitElement, css, html } from "lit";
import type { HaEvents } from "~/ha/events";
import type { HomeAssistant } from "~/ha/hass";
import { frontendHass } from "./contexts";
import "./frontend.js";

// HA's own dialog.
interface MoreInfoDialog extends HTMLElement {
  hass: ReturnType<typeof frontendHass>;
  showDialog(params: HaEvents["hass-more-info"]): void;
}

// What HA's elements ask for a dialog with.
interface ShowDialog {
  dialogTag: string;
  dialogParams: unknown;
}

type Dialog = HTMLElement & { hass: unknown; showDialog(params: unknown): void };

// The pages of the dialog that aren't in the bundle.
for (const page of ["settings", "related", "details", "add-to"])
  customElements.define(
    `ha-more-info-${page}`,
    class extends LitElement {
      static styles = css`
        :host {
          display: block;
          height: 480px;
          padding: var(--ha-space-6);
          color: var(--secondary-text-color);
        }
      `;

      protected render() {
        return html`Home Assistant shows its own page here.`;
      }
    },
  );

// Opens the dialog for every card. Like in HA, there is only one. It goes next to the card for the
// story's theme.
window.addEventListener("hass-more-info", (e) => {
  const card = e
    .composedPath()
    .find(
      (n): n is HTMLElement & { hass: HomeAssistant } => n instanceof HTMLElement && "hass" in n,
    );
  if (!card) return;
  const dialog =
    document.querySelector<MoreInfoDialog>("ha-more-info-dialog") ??
    (document.createElement("ha-more-info-dialog") as MoreInfoDialog);
  dialog.hass = frontendHass(card.hass);
  if (!dialog.isConnected) document.querySelector(".theme")?.append(dialog);
  dialog.showDialog(e.detail);
});

// Dialogs that HA's own elements open, like the one for an item of a list. Each one gets a new element.
window.addEventListener("show-dialog", (e) => {
  const { dialogTag, dialogParams } = (e as CustomEvent<ShowDialog>).detail;
  if (!customElements.get(dialogTag)) return;
  const from = e.composedPath().find((n): n is Dialog => n instanceof HTMLElement && "hass" in n);
  const dialog = document.createElement(dialogTag) as Dialog;
  dialog.hass = from?.hass;
  dialog.addEventListener("dialog-closed", () => dialog.remove());
  document.querySelector(".theme")?.append(dialog);
  dialog.showDialog(dialogParams);
});
