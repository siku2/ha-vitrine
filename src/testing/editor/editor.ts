import { LitElement, css, html, nothing } from "lit";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { alert, alertStyles } from "./alert";
import "./form";
import "./object";
import { stringify } from "yaml";

type Config = Record<string, unknown>;

export type EditableCard = HTMLElement & { setConfig(config: unknown): void };

// A card's own editor element, from its static `getConfigElement`.
type EditorElement = EditableCard & { hass?: HomeAssistant };

type CardClass = {
  getConfigForm?(): ConfigForm;
  getConfigElement?(): Promise<HTMLElement>;
};

// A stand-in for HA's card editor dialog: the config form next to a live preview of the card.
export class MockCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    form: { attribute: false },
    element: { attribute: false },
    card: { attribute: false },
    width: { type: Number },
    config: { state: true },
    error: { state: true },
    cardError: { state: true },
    code: { state: true },
  };
  declare hass: HomeAssistant;
  declare form?: ConfigForm;
  declare element?: EditorElement;
  declare card: EditableCard;
  declare width: number;
  declare config: Config;
  // The editor can't show the config. HA switches to YAML.
  declare error?: string;
  // Only the preview shows this one.
  declare cardError?: string;
  declare code: boolean;

  constructor() {
    super();
    this.code = false;
  }

  // Like HA: the editor checks the config first. If that throws, the editor shows the message and switches to YAML.
  apply(config: Config) {
    this.config = config;
    const message = (e: unknown) => (e instanceof Error ? e.message : String(e));
    try {
      this.form?.assertConfig(config);
      this.element?.setConfig(config);
      this.error = undefined;
    } catch (e) {
      this.error = message(e);
      this.code = true;
    }
    try {
      this.card.setConfig(config);
      this.cardError = undefined;
    } catch (e) {
      this.cardError = message(e);
    }
  }

  private changed = (e: CustomEvent) => {
    // HA drops top-level keys that a field cleared.
    const config = Object.fromEntries(
      Object.entries(e.detail.value as Config).filter(([, v]) => v !== undefined),
    );
    this.apply(config);
  };

  private renderCode() {
    const lines = stringify(this.config).trimEnd().split("\n");
    return html`<pre class="code" tabindex="0" aria-label="YAML">
${lines.map((l) => html`<span>${l}</span>`)}</pre>`;
  }

  protected render() {
    const error = this.error
      ? alert(
          "warning",
          "Visual editor not supported",
          html`<ul>
              <li>${this.error}</li>
            </ul>
            ${"You can still edit your config using YAML."}`,
        )
      : nothing;
    return html`
      <div class="dialog" role="dialog" aria-labelledby="header">
        <h2 id="header">${"Card configuration"}</h2>
        <div class="content">
          <div class="editor">
            ${
              this.code
                ? this.renderCode()
                : this.element
                  ? this.element
                  : !this.form
                    ? nothing
                    : html`<mock-ha-form
                        .hass=${this.hass}
                        .data=${this.config}
                        .schema=${this.form.schema}
                        .computeLabel=${this.form.computeLabel}
                        .computeHelper=${this.form.computeHelper}
                        @value-changed=${this.changed}
                      ></mock-ha-form>`
            }
            ${error}
          </div>
          <div class="preview">
            <div style="width: ${this.width}px">
              <div ?hidden=${!!this.cardError}>${this.card}</div>
              ${
                this.cardError
                  ? html`<ha-card
                      >${alert("error", "Configuration error", this.cardError)}</ha-card
                    >`
                  : nothing
              }
            </div>
          </div>
        </div>
        <div class="footer">
          <button class="text-button" @click=${() => (this.code = !this.code)}>
            ${this.code ? "Show visual editor" : "Show code editor"}
          </button>
        </div>
      </div>
    `;
  }

  static styles = [
    alertStyles,
    css`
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
      .editor {
        display: flex;
        flex-direction: column;
        gap: 16px;
        min-width: 0;
        padding-bottom: 8px;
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
      ha-card .alert {
        margin: 8px;
      }
      .code {
        margin: 0;
        padding: 8px 0;
        counter-reset: line;
        background: var(--secondary-background-color);
        border-radius: 4px;
        font:
          13px/20px ui-monospace,
          "Roboto Mono",
          monospace;
        white-space: pre-wrap;
        word-break: break-all;
        overflow: auto;
      }
      .code span {
        display: block;
        padding-left: 48px;
        text-indent: -48px;
      }
      .code span::before {
        counter-increment: line;
        content: counter(line);
        display: inline-block;
        width: 32px;
        margin-right: 16px;
        text-align: right;
        text-indent: 0;
        color: var(--secondary-text-color);
      }
      .footer {
        display: flex;
        padding: 16px 24px 24px;
      }
      .text-button {
        all: unset;
        padding: 0 12px;
        height: 40px;
        border-radius: 20px;
        color: var(--primary-color);
        font-weight: 500;
        cursor: pointer;
      }
      .text-button:hover {
        background: color-mix(in srgb, var(--primary-color) 8%, transparent);
      }
      .text-button:focus-visible {
        outline: 2px solid var(--primary-color);
      }
    `,
  ];
}

customElements.define("mock-card-editor", MockCardEditor);

interface Options {
  card: EditableCard;
  config: Config;
  // For the entity and device pickers.
  hass: HomeAssistant;
  width: number;
}

// Applies the config right away, so the caller can give the card its `hass` after `setConfig`, like HA does.
export const cardEditor = ({ card, config, hass, width }: Options): MockCardEditor => {
  const editor = document.createElement("mock-card-editor") as MockCardEditor;
  const cls = card.constructor as unknown as CardClass;
  editor.form = cls.getConfigForm?.();
  editor.card = card;
  editor.hass = hass;
  editor.width = width;
  editor.apply(config);
  // A custom editor element arrives later. HA sets its config again with every change.
  void cls.getConfigElement?.().then((el) => {
    const element = el as EditorElement;
    element.hass = hass;
    element.addEventListener("config-changed", (e) =>
      editor.apply((e as CustomEvent<{ config: Config }>).detail.config),
    );
    editor.element = element;
    editor.apply(editor.config);
  });
  return editor;
};
