import { LitElement, css, html, nothing } from "lit";
import { entityName } from "~/ha/entity";
import { formText } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { LAYER_TYPES, type LayerType, checkEditable } from "./config";
import { layerSchema, pictureSchema } from "./form";
import { windStub } from "./wind-stub";

type Data = Record<string, unknown>;
type Layer = Data & { type: LayerType };

const ICONS: Record<LayerType, string> = { wind: "mdi:weather-windy", sun: "mdi:weather-sunny" };

// Only one rose fits on the compass.
const SINGLE: ReadonlySet<LayerType> = new Set(["wind"]);

// HA drops options that a field cleared.
const defined = (data: Data): Data =>
  Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));

// HA's form can't edit a list of different layers. Each layer gets its own form.
export class CompassEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    open: { state: true },
  };
  declare hass?: HomeAssistant;
  declare config?: Data;
  declare open?: number;

  // Throws for configs the editor can't show. HA then shows the code editor.
  setConfig(config: unknown): void {
    checkEditable(config);
    this.config = config as Data;
  }

  private get layers(): Layer[] {
    return (this.config?.layers as Layer[] | undefined) ?? [];
  }

  private emit(config: Data) {
    this.config = config;
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }),
    );
  }

  private setLayers(layers: Layer[]) {
    this.emit({ ...this.config, layers });
  }

  private move(i: number, by: number) {
    const next = [...this.layers];
    const [layer] = next.splice(i, 1);
    next.splice(i + by, 0, layer!);
    if (this.open === i) this.open = i + by;
    else if (this.open === i + by) this.open = i;
    this.setLayers(next);
  }

  private removeLayer(i: number) {
    if (this.open === i) this.open = undefined;
    else if (this.open !== undefined && this.open > i) this.open -= 1;
    this.setLayers(this.layers.filter((_, j) => j !== i));
  }

  private addLayer(type: LayerType) {
    const layer: Layer = type === "wind" && this.hass ? { type, ...windStub(this.hass) } : { type };
    this.open = this.layers.length;
    this.setLayers([...this.layers, layer]);
  }

  private description(layer: Layer): string {
    const id = layer.type === "wind" ? layer.direction : layer.weather;
    if (typeof id !== "string" || !this.hass) return "";
    return entityName(this.hass, id) ?? id;
  }

  private renderLayer(layer: Layer, i: number, count: number) {
    const open = this.open === i;
    const button = (label: string, icon: string, click: () => void, disabled = false) =>
      html`<button
        class="icon-button"
        aria-label=${label}
        title=${label}
        ?disabled=${disabled}
        @click=${click}
      >
        <ha-icon icon=${icon}></ha-icon>
      </button>`;
    return html`<div class="layer">
      <div class="row">
        <ha-icon class="type" icon=${ICONS[layer.type]}></ha-icon>
        <div class="text">
          <span>${t(`editor.layer_${layer.type}`)}</span>
          <span class="secondary">${this.description(layer)}</span>
        </div>
        ${button(t("editor.move_up"), "mdi:arrow-up", () => this.move(i, -1), i === 0)}
        ${button(t("editor.move_down"), "mdi:arrow-down", () => this.move(i, 1), i === count - 1)}
        <button
          class="icon-button"
          aria-label=${t("editor.edit")}
          title=${t("editor.edit")}
          aria-expanded=${open}
          @click=${() => (this.open = open ? undefined : i)}
        >
          <ha-icon icon=${open ? "mdi:chevron-up" : "mdi:pencil"}></ha-icon>
        </button>
        ${button(t("editor.remove"), "mdi:delete", () => this.removeLayer(i), count === 1)}
      </div>
      ${
        open
          ? html`<ha-form
              .hass=${this.hass}
              .data=${layer}
              .schema=${layerSchema(layer.type)}
              .computeLabel=${formText.computeLabel}
              .computeHelper=${formText.computeHelper}
              @value-changed=${(e: CustomEvent<{ value: Data }>) => {
                e.stopPropagation();
                const next = { ...defined(e.detail.value), type: layer.type } as Layer;
                this.setLayers(this.layers.map((l, j) => (j === i ? next : l)));
              }}
            ></ha-form>`
          : nothing
      }
    </div>`;
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const layers = this.layers;
    const addable = LAYER_TYPES.filter(
      (type) => !SINGLE.has(type) || !layers.some((l) => l.type === type),
    );
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${this.config}
        .schema=${pictureSchema()}
        .computeLabel=${formText.computeLabel}
        .computeHelper=${formText.computeHelper}
        @value-changed=${(e: CustomEvent<{ value: Data }>) => {
          e.stopPropagation();
          this.emit(defined({ ...this.config, ...e.detail.value }));
        }}
      ></ha-form>
      <section>
        <h3>${t("editor.layers")}</h3>
        <div class="layers">${layers.map((l, i) => this.renderLayer(l, i, layers.length))}</div>
        <div class="add">
          ${addable.map(
            (type) =>
              html`<button class="text-button" @click=${() => this.addLayer(type)}>
                <ha-icon icon="mdi:plus"></ha-icon>${t(`editor.add_${type}`)}
              </button>`,
          )}
        </div>
        <p class="helper">${t("editor.layers_helper")}</p>
      </section>
    `;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    h3 {
      margin: 0 0 8px;
      font-size: 16px;
      font-weight: 500;
    }
    .layers {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .layer {
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .row {
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 56px;
      padding: 0 4px 0 16px;
    }
    .type {
      margin-right: 12px;
      color: var(--secondary-text-color);
    }
    .text {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }
    .text span {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
    .secondary,
    .helper {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .helper {
      margin: 4px 16px 0;
    }
    .layer ha-form {
      display: block;
      padding: 8px 16px 16px;
      border-top: 1px solid var(--divider-color);
    }
    button {
      all: unset;
      cursor: pointer;
      color: var(--primary-text-color);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    button[disabled] {
      cursor: default;
      opacity: 0.38;
    }
    .icon-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      color: var(--secondary-text-color);
    }
    .icon-button:not([disabled]):hover,
    .text-button:hover {
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
    }
    .add {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    .text-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 0 16px 0 12px;
      height: 40px;
      border-radius: 20px;
      color: var(--primary-color);
      font-weight: 500;
    }
  `;
}

if (!customElements.get("vitrine-compass-editor"))
  customElements.define("vitrine-compass-editor", CompassEditor);
