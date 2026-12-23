import { LitElement, css, html } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import type { MoreInfoDetail } from "~/ha/more-info";
import { frontendHass } from "./contexts";
import "./frontend.js";

// HA's own dialog.
interface MoreInfoDialog extends HTMLElement {
  hass: ReturnType<typeof frontendHass>;
  showDialog(params: MoreInfoDetail): void;
}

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
