import { LitElement, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import { frontendHass, provideContexts } from "~/testing/ha-frontend/contexts";
import "~/testing/ha-frontend/frontend.js";
import "./code-editor";

type Config = Record<string, unknown> & { type: string };

export type EditableCard = HTMLElement & { setConfig(config: unknown): void };

// HA's own editor. It shows the card's form or editor element, and switches to YAML for configs they can't show.
interface CardElementEditor extends HTMLElement {
  hass: ReturnType<typeof frontendHass>;
  value: Config;
  GUImode: boolean;
  toggleMode(): Promise<void>;
}

// HA's editor next to a live preview of the card, like in HA's dialog.
class CardEditor extends LitElement {
  static properties = { error: { state: true }, code: { state: true } };
  // Only the preview shows this one.
  declare error?: string;
  declare code: boolean;
  editor = document.createElement("hui-card-element-editor") as CardElementEditor;
  card!: EditableCard;
  width = 0;

  constructor() {
    super();
    this.code = false;
    this.editor.addEventListener("config-changed", (e) => {
      e.stopPropagation();
      this.preview((e as CustomEvent<{ config: Config }>).detail.config);
    });
    this.editor.addEventListener("GUImode-changed", () => (this.code = !this.editor.GUImode));
  }

  preview(config: Config) {
    try {
      this.card.setConfig(config);
      this.error = undefined;
    } catch (e) {
      this.error = e instanceof Error ? e.message : String(e);
    }
  }

  protected render() {
    return html`
      <div class="dialog" role="dialog" aria-labelledby="header">
        <h2 id="header">${"Card configuration"}</h2>
        <div class="content">
          ${this.editor}
          <div class="preview">
            <div style="width: ${this.width}px">
              <div ?hidden=${!!this.error}>${this.card}</div>
              ${
                this.error
                  ? html`<ha-card
                      ><ha-alert alert-type="error" .title=${"Configuration error"}
                        >${this.error}</ha-alert
                      ></ha-card
                    >`
                  : nothing
              }
            </div>
          </div>
        </div>
        <div class="footer">
          <ha-button appearance="plain" @click=${() => this.editor.toggleMode()}>
            ${this.code ? "Show visual editor" : "Show code editor"}
          </ha-button>
        </div>
      </div>
    `;
  }

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .dialog {
      container-type: inline-size;
      background: var(--card-background-color);
      border-radius: 24px;
      box-shadow:
        0 11px 15px -7px rgba(0, 0, 0, 0.2),
        0 24px 38px 3px rgba(0, 0, 0, 0.14);
    }
    h2 {
      margin: 0;
      padding: 24px 24px 16px;
      font-size: 22px;
      font-weight: 400;
      line-height: 28px;
    }
    .content {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 24px;
      padding: 0 24px;
    }
    @container (max-width: 900px) {
      .content {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    .preview {
      display: flex;
      justify-content: center;
      align-self: start;
      position: sticky;
      top: 24px;
      padding: 24px;
      background: var(--primary-background-color);
      border-radius: 16px;
    }
    [hidden] {
      display: none;
    }
    .footer {
      display: flex;
      padding: 16px 24px 24px;
    }
  `;
}

customElements.define("card-editor", CardEditor);

interface Options {
  card: EditableCard;
  config: Config;
  // For the entity and device pickers.
  hass: HomeAssistant;
  width: number;
}

// Applies the config right away, so the caller can give the card its `hass` after `setConfig`, like HA does.
export const cardEditor = ({ card, config, hass, width }: Options): HTMLElement => {
  provideContexts(hass);
  const editor = document.createElement("card-editor") as CardEditor;
  editor.card = card;
  editor.width = width;
  editor.preview(config);
  editor.editor.hass = frontendHass(hass);
  editor.editor.value = config;
  return editor;
};
