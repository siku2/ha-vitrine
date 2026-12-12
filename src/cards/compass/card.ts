import { LitElement, css, html, nothing } from "lit";
import type { ReactiveControllerHost } from "lit";
import { SIZE, compass, compassStyles } from "~/components/compass";
import { sunStyles } from "~/components/compass-sun";
import { missingValue, quantity } from "~/components/quantity";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/actions";
import { entityName } from "~/ha/entity";
import { formatEntity } from "~/ha/format";
import { loadHaForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { roseStyles } from "./wind-rose";
import {
  type CompassConfig,
  type EntityItem,
  type LayerConfig,
  type LayerType,
  parseConfig,
  statLayer,
} from "./config";
import "./editor";
import type { CompassLayer, LayerStat } from "./layer";
import { stubConfig } from "./stub";
import { SunLayer } from "./sun-layer";
import { WindLayer, windLayerStyles } from "./wind-layer";

const createLayer = (host: ReactiveControllerHost & HTMLElement, c: LayerConfig): CompassLayer =>
  c.type === "wind" ? new WindLayer(host, c) : new SunLayer(c);

// Any entity in the footer, with HA's formatting.
const entityStat = (hass: HomeAssistant, item: EntityItem): LayerStat => {
  const st = hass.states[item.entity];
  const number = formatEntity(hass, item.entity);
  const text = st && st.state !== "unavailable" && st.state !== "unknown";
  return {
    label: entityName(hass, item.entity, item.name) ?? item.entity,
    value: number
      ? quantity(number)
      : text
        ? hass
            .formatEntityStateToParts(st)
            .map((p) => p.value)
            .join("")
        : missingValue(hass),
    entity: item.entity,
  };
};

// Keeps a layer of the same type at the same place, so its loaded data and selection survive.
const reuse = (layer: CompassLayer | undefined, c: LayerConfig): boolean => {
  if (layer instanceof WindLayer && c.type === "wind") layer.setConfig(c);
  else if (layer instanceof SunLayer && c.type === "sun") layer.setConfig(c);
  else return false;
  return true;
};

export class CompassCard extends LitElement {
  private config?: CompassConfig;
  private layers: CompassLayer[] = [];
  private _hass?: HomeAssistant;

  static async getConfigElement(): Promise<HTMLElement> {
    await loadHaForm();
    return document.createElement("vitrine-compass-editor");
  }

  static getStubConfig(hass: HomeAssistant) {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    const old = this.layers;
    this.layers = this.config.layers.map((c, i) => {
      const layer = old[i];
      if (reuse(layer, c)) return layer!;
      return createLayer(this, c);
    });
    for (const layer of old) if (!this.layers.includes(layer)) layer.dispose?.();
    if (this._hass) for (const layer of this.layers) layer.sync?.(this._hass);
    this.requestUpdate();
  }

  getCardSize(): number {
    return 5;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    const general =
      !old ||
      old.locale !== hass.locale ||
      old.config !== hass.config ||
      old.themes !== hass.themes;
    let changed = general;
    for (const layer of this.layers) {
      if (general || layer.entities.some((id) => old.states[id] !== hass.states[id])) {
        layer.sync?.(hass);
        changed = true;
      }
    }
    const footer = this.config?.footer;
    for (const item of footer === "none" ? [] : (footer ?? [])) {
      if (typeof item !== "string" && old?.states[item.entity] !== hass.states[item.entity])
        changed = true;
    }
    if (changed) this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private layer(type: LayerType): CompassLayer | undefined {
    const i = this.config?.layers.findIndex((l) => l.type === type) ?? -1;
    return this.layers[i];
  }

  // The configured header layer, or the first one.
  private headerLayer(c: CompassConfig): CompassLayer | undefined {
    if (c.header === "none") return undefined;
    return c.header ? this.layer(c.header) : this.layers[0];
  }

  private stats(hass: HomeAssistant, c: CompassConfig): LayerStat[] {
    if (c.footer === "none") return [];
    if (!c.footer)
      return this.layers.flatMap((l) => l.defaultStats(hass).flatMap((k) => l.stat(hass, k) ?? []));
    return c.footer.flatMap((item) => {
      if (typeof item !== "string") return [entityStat(hass, item)];
      const key = item.slice(item.indexOf(".") + 1);
      return this.layer(statLayer(item))?.stat(hass, key) ?? [];
    });
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c || this.layers.length === 0) return nothing;
    const style = this.layers
      .map((l) => l.style ?? "")
      .filter(Boolean)
      .join("; ");
    const top = this.headerLayer(c);
    return html`<ha-card class=${c.image ? "on-image" : ""} style=${style}>
      ${top ? this.renderHeader(hass, c, top) : nothing}
      <div class="content">
        <div class="chart">
          ${this.renderCompass(hass, c, top ?? this.layers[0]!)}
          ${this.layers.map((l) => l.below?.(hass) ?? nothing)}
        </div>
        ${this.renderStats(this.stats(hass, c))}
      </div>
    </ha-card>`;
  }

  private renderHeader(hass: HomeAssistant, c: CompassConfig, top: CompassLayer) {
    const h = top.header(hass);
    return html`<div class="header">
      <button class="now" @click=${() => moreInfo(this, h.entity)}>
        <span class="name">${c.name ?? top.name}</span>
        <span class="value">${h.value}</span>
        <span class="secondary">${h.secondary.join(" · ")}</span>
      </button>
      ${this.layers.map((l) => l.controls?.(hass) ?? nothing)}
    </div>`;
  }

  private renderCompass(hass: HomeAssistant, c: CompassConfig, target: CompassLayer) {
    const onImage = !!c.image;
    return html`<button
      class="compass-button"
      aria-label=${this.layers.map((l) => l.summary(hass)).join(". ")}
      @click=${() => moreInfo(this, target.target)}
    >
      <div class="compass">
        <svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
          ${compass({
            image: c.image,
            imageRotation: c.image_rotation ?? 0,
            labels: (["n", "e", "s", "w"] as const).map((d) => t(`compass.${d}`)),
            covered: this.layers.flatMap((l) => l.covers?.(hass) ?? []),
            layers: this.layers.map((l) => l.draw(hass, onImage)),
          })}
        </svg>
        ${this.layers.map((l) => l.overlay?.(hass) ?? nothing)}
      </div>
    </button>`;
  }

  private renderStats(stats: LayerStat[]) {
    if (stats.length === 0) return nothing;
    return html`<dl>
      ${stats.map(
        (s) =>
          html`<div>
            <dt>${s.label}</dt>
            <dd>
              ${
                s.entity
                  ? html`<button @click=${() => moreInfo(this, s.entity!)}>${s.value}</button>`
                  : s.value
              }
            </dd>
            ${s.detail ? html`<dd class="detail">${s.detail}</dd>` : nothing}
          </div>`,
      )}
    </dl>`;
  }

  static styles = [
    tokens,
    compassStyles,
    roseStyles,
    sunStyles,
    windLayerStyles,
    css`
      :host {
        display: block;
        --vitrine-wind-color: var(--blue-color, #2196f3);
        --vitrine-wind-band-base: var(--card-background-color, white);
      }
      ha-card {
        padding: var(--vitrine-spacing);
        container-type: inline-size;
      }
      button {
        font: inherit;
        color: inherit;
        background: none;
        border: none;
        padding: 0;
        text-align: inherit;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 2px solid var(--vitrine-focus);
        outline-offset: 2px;
        border-radius: 4px;
      }
      .header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }
      .now {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        line-height: 24px;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text-secondary);
      }
      .value {
        font-size: 28px;
        line-height: 36px;
        font-weight: 400;
        color: var(--vitrine-text);
        white-space: nowrap;
      }
      .unit {
        font-size: 18px;
        color: var(--vitrine-text-secondary);
        font-weight: 400;
      }
      .secondary {
        font-size: 14px;
        color: var(--vitrine-text-secondary);
      }
      .content {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px 16px;
        align-items: center;
      }
      .chart {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }
      .compass-button {
        width: 100%;
        max-width: 360px;
      }
      .compass svg {
        display: block;
      }
      dl {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(8em, 1fr));
        gap: 12px 16px;
        padding-top: 12px;
        border-top: 1px solid var(--vitrine-divider);
        align-items: start;
      }
      dl div {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      dt {
        font-size: 12px;
        color: var(--vitrine-text-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      dd {
        margin: 0;
        font-size: 16px;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      dd .unit {
        font-size: 12px;
      }
      dd.detail {
        font-size: 12px;
        font-weight: 400;
        color: var(--vitrine-text-secondary);
      }
      @container (min-width: 480px) {
        .content {
          grid-template-columns: minmax(0, 360px) auto;
          justify-content: center;
          column-gap: 32px;
        }
        dl {
          grid-template-columns: auto;
          padding: 0 0 0 16px;
          border-top: none;
          border-left: 1px solid var(--vitrine-divider);
        }
      }
    `,
  ];
}
