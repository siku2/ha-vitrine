import { LitElement, css, html } from "lit";

// A plain text field instead of HA's code editor, which is large.
class CodeEditor extends LitElement {
  static properties = {
    value: {},
    readOnly: { type: Boolean },
    error: { type: Boolean, reflect: true },
  };
  declare value?: string;
  declare readOnly: boolean;
  declare error: boolean;

  static styles = css`
    textarea {
      box-sizing: border-box;
      width: 100%;
      padding: var(--ha-space-2);
      field-sizing: content;
      resize: none;
      color: inherit;
      font: 13px/20px var(--ha-font-family-code);
      background: var(--secondary-background-color);
      border: 1px solid transparent;
      border-radius: var(--ha-border-radius-sm);
    }
    :host([error]) textarea {
      border-color: var(--error-color);
    }
  `;

  focus() {
    this.renderRoot.querySelector("textarea")?.focus();
  }

  // HA marks the line.
  setYamlError(error: unknown) {
    this.error = !!error;
  }

  private input = (e: InputEvent) => {
    this.value = (e.target as HTMLTextAreaElement).value;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: this.value } }));
  };

  protected render() {
    return html`<textarea
      aria-label="YAML"
      spellcheck="false"
      .value=${this.value ?? ""}
      ?readonly=${this.readOnly}
      @input=${this.input}
    ></textarea>`;
  }
}

customElements.define("ha-code-editor", CodeEditor);
