import { LitElement, css, html, nothing, svg } from "lit";
import { BadgeShifts } from "~/components/badge-shifts";
import { CardSize } from "~/components/card-size";
import { SIZE, compass, compassLabels, compassStyles } from "~/components/compass";
import { compassMarkStyles } from "~/components/compass-marks";
import { missingValue, quantity } from "~/components/quantity";
import { headerStyles } from "~/design/header";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/more-info";
import { entityName } from "~/ha/entity";
import { formatEntity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { type CompassConfig, type EntityItem, parseConfig } from "./config";
import "./editor";
import { type CompassLayer, KINDS, type LayerStat, layerId, statKey, statLayer } from "./layers";
import { Picture } from "./picture";
import { stubConfig } from "./stub";

interface Placed {
  id: string;
  layer: CompassLayer;
}

// Any entity in the footer, with HA's formatting.
const entityStat = (hass: HomeAssistant, item: EntityItem): LayerStat => {
  const st = hass.states[item.entity];
  const number = formatEntity(hass, item.entity);
  const text = st && st.state !== "unavailable" && st.state !== "unknown";
  return {
    label: entityName(hass, item.entity, item.name) ?? item.entity,
    value: number ? quantity(number) : text ? hass.formatEntityState(st) : missingValue(hass),
    entity: item.entity,
  };
};

export class CompassCard extends LitElement {
  private config?: CompassConfig;
  private placed: Placed[] = [];
  private _hass?: HomeAssistant;
  private picture = new Picture(() => this.requestUpdate());
  private size = new CardSize(this, ".content");

  static getConfigElement(): HTMLElement {
    return document.createElement("vitrine-compass-editor");
  }

  static getStubConfig(hass: HomeAssistant) {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    const old = this.placed;
    // A layer with the same ID keeps its loaded data and selection.
    this.placed = this.config.layers.map((c) => {
      const id = layerId(c);
      const kept = old.find((p) => p.id === id);
      if (kept) {
        kept.layer.setConfig(c);
        return kept;
      }
      return { id, layer: KINDS[c.type].create(this, c) };
    });
    for (const p of old) if (!this.placed.includes(p)) p.layer.dispose?.();
    if (this._hass) {
      this.picture.set(this._hass, this.config.image, true);
      for (const layer of this.layers) layer.sync?.(this._hass);
    }
    this.requestUpdate();
  }

  // At full column width: the header, the compass with its legend and the footer.
  getCardSize(): number {
    const c = this.config;
    if (!c) return 7;
    const header = c.header === "none" ? 0 : 2;
    const stats = this._hass ? this.stats(this._hass, c).length : 0;
    return this.size.rows(header + 7 + Math.ceil(stats / 3) * 1.5);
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
    // HA's config changes when it restarts.
    this.picture.set(hass, this.config?.image, old?.config !== hass.config);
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

  private get layers(): CompassLayer[] {
    return this.placed.map((p) => p.layer);
  }

  private layer(id: string): CompassLayer | undefined {
    return this.placed.find((p) => p.id === id)?.layer;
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
      return this.layer(statLayer(item))?.stat(hass, statKey(item)) ?? [];
    });
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c || this.layers.length === 0) return nothing;
    const top = this.headerLayer(c);
    return html`<ha-card class=${this.picture.url ? "on-image" : ""}>
      ${top ? this.renderHeader(hass, c, top) : nothing}
      <div class="content">
        <div class="chart">
          ${this.renderCompass(hass, c, top ?? this.layers[0]!)}
          ${this.styled((l) => l.below?.(hass))}
        </div>
        ${this.renderStats(this.stats(hass, c))}
      </div>
    </ha-card>`;
  }

  // Each layer has its own colors, also next to another one of the same type.
  private styled(part: (layer: CompassLayer) => unknown) {
    return this.layers.map(
      (l) => html`<div class="layer" style=${l.style ?? ""}>${part(l) ?? nothing}</div>`,
    );
  }

  private renderHeader(hass: HomeAssistant, c: CompassConfig, top: CompassLayer) {
    const h = top.header(hass);
    return html`<div class="header">
      <button class="now interactive" @click=${() => moreInfo(this, h.entity)}>
        <span class="name">${c.name ?? top.name(hass)}</span>
        <span class="value">${h.value}</span>
        <span class="secondary">${h.secondary.join(" · ")}</span>
      </button>
      ${this.layers.map((l) => l.controls?.(hass) ?? nothing)}
    </div>`;
  }

  private shifts = new BadgeShifts(this);

  private renderCompass(hass: HomeAssistant, c: CompassConfig, target: CompassLayer) {
    const image = this.picture.url;
    const onImage = !!image;
    const marks = this.layers.flatMap((l) => l.marks?.(hass) ?? []);
    const badges = this.layers.flatMap((key) => {
      const bearing = key.covers?.(hass);
      return bearing === undefined ? [] : [{ key, bearing }];
    });
    const shifts = this.shifts.update(badges, marks);
    return html`<button
      class="compass-button interactive"
      aria-label=${this.layers.map((l) => l.summary(hass)).join(". ")}
      @click=${() => moreInfo(this, target.target)}
    >
      <div class="compass">
        <svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
          ${compass({
            image,
            imageRotation: c.image_rotation ?? 0,
            layers: this.layers.map(
              (l) => svg`<g style=${l.style ?? ""}>${l.draw(hass, onImage)}</g>`,
            ),
          })}
        </svg>
        ${compassLabels(
          (["n", "e", "s", "w"] as const).map((d) => t(`compass.${d}`)),
          // Badges closer to the center are clear of the letters.
          badges.filter((b) => shifts.get(b.key)! >= 0).map((b) => b.bearing),
        )}
        ${this.styled((l) => l.overlay?.(hass, shifts.get(l) ?? 0))}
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
                  ? html`<button class="interactive" @click=${() => moreInfo(this, s.entity!)}>
                      ${s.value}
                    </button>`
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
    interactiveStyles,
    headerStyles,
    compassStyles,
    compassMarkStyles,
    ...Object.values(KINDS).map((k) => k.styles),
    css`
      :host {
        display: block;
      }
      ha-card {
        box-sizing: border-box;
        height: 100%;
        padding: var(--vitrine-spacing);
        container-type: inline-size;
      }
      .layer {
        display: contents;
      }
      .compass-button {
        border-radius: 50%;
      }
      .compass-button:hover {
        background: none;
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
        grid-template-columns: repeat(auto-fit, minmax(min(8em, calc(50% - 8px)), 1fr));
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
        font-size: var(--ha-font-size-s);
        color: var(--vitrine-text-secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      dd {
        margin: 0;
        font-size: var(--ha-font-size-l);
        font-weight: var(--ha-font-weight-normal);
        color: var(--vitrine-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      dd .unit {
        font-size: var(--ha-font-size-s);
      }
      dd.detail {
        font-size: var(--ha-font-size-s);
        font-weight: var(--ha-font-weight-normal);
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
