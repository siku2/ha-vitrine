import { LitElement, type TemplateResult, css, html, nothing } from "lit";
import { entityName } from "~/ha/entity";
import { formText } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import {
  type FooterItem,
  LAYER_STATS,
  LAYER_TYPES,
  type LayerType,
  type StatRef,
  checkEditable,
  defaultFooter,
  statLayer,
} from "./config";
import { cardSchema, entityItemSchema, layerSchema } from "./form";
import { windStub } from "./wind-stub";

type Data = Record<string, unknown>;
type Layer = Data & { type: LayerType };

const ICONS: Record<LayerType, string> = { wind: "mdi:weather-windy", sun: "mdi:weather-sunny" };

// HA drops options that a field cleared.
const defined = (data: Data): Data =>
  Object.fromEntries(Object.entries(data).filter(([, v]) => v !== undefined));

const moved = <T>(items: readonly T[], from: number, to: number): T[] => {
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item!);
  return next;
};

// Where the open row ends up after the row at `from` moves to `to`, or is removed without `to`.
const follow = (open: number | undefined, from: number, to?: number): number | undefined => {
  if (open === undefined) return undefined;
  if (open === from) return to;
  if (to === undefined) return open > from ? open - 1 : open;
  if (from < open && open <= to) return open - 1;
  if (to <= open && open < from) return open + 1;
  return open;
};

interface Row {
  icon: TemplateResult;
  label: string;
  secondary: string;
  // The row's own form, shown while it is open.
  form?: () => TemplateResult;
  removable: boolean;
}

// Rows that can be dragged into a new order, like the layers or the footer.
interface List {
  key: "layers" | "footer";
  rows: Row[];
  move(from: number, to: number): void;
  remove(i: number): void;
}

// HA's form can't edit a list of different layers. Each layer gets its own form.
export class CompassEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    open: { state: true },
  };
  declare hass?: HomeAssistant;
  declare config?: Data;
  // The open row, like "layers:1".
  declare open?: string;
  private dragging?: { key: string; from: number };

  // Throws for configs the editor can't show. HA then shows the code editor.
  setConfig(config: unknown): void {
    checkEditable(config);
    this.config = config as Data;
  }

  private get layers(): Layer[] {
    return (this.config?.layers as Layer[] | undefined) ?? [];
  }

  private get footer(): FooterItem[] | "none" {
    const footer = this.config?.footer as FooterItem[] | "none" | undefined;
    return footer ?? defaultFooter(this.layers);
  }

  private get items(): FooterItem[] {
    const footer = this.footer;
    return footer === "none" ? [] : footer;
  }

  private emit(config: Data) {
    this.config = config;
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }),
    );
  }

  private openIndex(key: string): number | undefined {
    const [k, i] = this.open?.split(":") ?? [];
    return k === key ? Number(i) : undefined;
  }

  private setOpen(key: string, i: number | undefined) {
    this.open = i === undefined ? undefined : `${key}:${i}`;
  }

  // A header or footer item whose layer is gone goes with it.
  private setLayers(layers: Layer[]) {
    const types = new Set(layers.map((l) => l.type));
    const { header, footer } = this.config ?? {};
    const keep = (item: FooterItem) => typeof item !== "string" || types.has(statLayer(item));
    this.emit(
      defined({
        ...this.config,
        layers,
        header: types.has(header as LayerType) || header === "none" ? header : undefined,
        footer: Array.isArray(footer) ? (footer as FooterItem[]).filter(keep) : footer,
      }),
    );
  }

  private setItems(items: FooterItem[]) {
    this.emit({ ...this.config, footer: items.length > 0 ? items : "none" });
  }

  private addLayer(type: LayerType) {
    const layer: Layer = type === "wind" && this.hass ? { type, ...windStub(this.hass) } : { type };
    this.setOpen("layers", this.layers.length);
    this.setLayers([...this.layers, layer]);
  }

  private addItem(item: FooterItem) {
    if (typeof item !== "string") this.setOpen("footer", this.items.length);
    this.setItems([...this.items, item]);
  }

  private form(schema: unknown, data: Data, change: (value: Data) => void) {
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${formText.computeLabel}
      .computeHelper=${formText.computeHelper}
      @value-changed=${(e: CustomEvent<{ value: Data }>) => {
        e.stopPropagation();
        change(defined(e.detail.value));
      }}
    ></ha-form>`;
  }

  private entityText(id: unknown, name?: string): string {
    if (typeof id !== "string" || !id || !this.hass) return "";
    return entityName(this.hass, id, name) ?? id;
  }

  private layerList(): List {
    const layers = this.layers;
    return {
      key: "layers",
      rows: layers.map((layer, i) => ({
        icon: html`<ha-icon icon=${ICONS[layer.type]}></ha-icon>`,
        label: t(`layer.${layer.type}`),
        secondary: this.entityText(layer.type === "wind" ? layer.direction : layer.weather),
        form: () =>
          this.form(layerSchema(layer.type), layer, (value) =>
            this.setLayers(layers.map((l, j) => (j === i ? { ...value, type: layer.type } : l))),
          ),
        removable: layers.length > 1,
      })),
      move: (from, to) => this.setLayers(moved(layers, from, to)),
      remove: (i) => this.setLayers(layers.filter((_, j) => j !== i)),
    };
  }

  private footerList(): List {
    const items = this.items;
    return {
      key: "footer",
      rows: items.map((item, i): Row => {
        if (typeof item === "string") {
          const type = statLayer(item);
          return {
            icon: html`<ha-icon icon=${ICONS[type]}></ha-icon>`,
            label: t(item),
            secondary: t(`layer.${type}`),
            removable: true,
          };
        }
        const st = item.entity ? this.hass?.states[item.entity] : undefined;
        // While the user picks the entity, the item has none.
        const entity = item.entity ?? "";
        return {
          icon: st
            ? html`<ha-state-icon .stateObj=${st}></ha-state-icon>`
            : html`<ha-icon icon="mdi:shape-outline"></ha-icon>`,
          label: this.entityText(entity, item.name) || t("editor.add_entity"),
          secondary: entity,
          form: () =>
            this.form(entityItemSchema(), item, (value) =>
              this.setItems(items.map((x, j) => (j === i ? (value as FooterItem) : x))),
            ),
          removable: true,
        };
      }),
      move: (from, to) => this.setItems(moved(items, from, to)),
      remove: (i) => this.setItems(items.filter((_, j) => j !== i)),
    };
  }

  private move(list: List, from: number, to: number) {
    this.setOpen(list.key, follow(this.openIndex(list.key), from, to));
    list.move(from, to);
  }

  private drop(list: List, to: number) {
    const d = this.dragging;
    this.dragging = undefined;
    if (d?.key === list.key && d.from !== to) this.move(list, d.from, to);
  }

  private keyMove(list: List, i: number, e: KeyboardEvent) {
    const to = i + (e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0);
    if (to === i || to < 0 || to >= list.rows.length) return;
    e.preventDefault();
    this.move(list, i, to);
    // The focus stays on the handle of the row that moved.
    void this.updateComplete.then(() =>
      this.renderRoot
        .querySelectorAll<HTMLElement>(`[data-list="${list.key}"] .handle`)
        [to]?.focus(),
    );
  }

  private iconButton(label: string, icon: string, click: () => void, disabled = false) {
    return html`<button
      class="icon-button"
      aria-label=${label}
      title=${label}
      ?disabled=${disabled}
      @click=${click}
    >
      <ha-icon icon=${icon}></ha-icon>
    </button>`;
  }

  private renderRow(list: List, row: Row, i: number, open: boolean) {
    return html`<div class="item">
      <div
        class="row"
        draggable="true"
        @dragstart=${(e: DragEvent) => {
          this.dragging = { key: list.key, from: i };
          e.dataTransfer?.setData("text/plain", String(i));
        }}
        @dragover=${(e: DragEvent) => {
          if (this.dragging?.key === list.key) e.preventDefault();
        }}
        @drop=${(e: DragEvent) => {
          e.preventDefault();
          this.drop(list, i);
        }}
        @dragend=${() => (this.dragging = undefined)}
      >
        <button
          class="icon-button handle"
          aria-label=${t("editor.drag")}
          title=${t("editor.drag")}
          ?disabled=${list.rows.length < 2}
          @keydown=${(e: KeyboardEvent) => this.keyMove(list, i, e)}
        >
          <ha-icon icon="mdi:drag"></ha-icon>
        </button>
        <span class="type">${row.icon}</span>
        <div class="text">
          <span>${row.label}</span>
          <span class="secondary">${row.secondary}</span>
        </div>
        ${
          row.form
            ? html`<button
                class="icon-button"
                aria-label=${t("editor.edit")}
                title=${t("editor.edit")}
                aria-expanded=${open}
                @click=${() => this.setOpen(list.key, open ? undefined : i)}
              >
                <ha-icon icon=${open ? "mdi:chevron-up" : "mdi:pencil"}></ha-icon>
              </button>`
            : nothing
        }
        ${this.iconButton(
          t("editor.remove"),
          "mdi:delete",
          () => {
            this.setOpen(list.key, follow(this.openIndex(list.key), i));
            list.remove(i);
          },
          !row.removable,
        )}
      </div>
      ${open && row.form ? html`<div class="form">${row.form()}</div>` : nothing}
    </div>`;
  }

  private renderList(list: List) {
    const open = this.openIndex(list.key);
    return html`<div class="list" data-list=${list.key}>
      ${list.rows.map((row, i) => this.renderRow(list, row, i, open === i))}
    </div>`;
  }

  private addButton(label: string, click: () => void) {
    return html`<button class="text-button" @click=${click}>
      <ha-icon icon="mdi:plus"></ha-icon>${label}
    </button>`;
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const types = this.layers.map((l) => l.type);
    const items = this.items;
    const free = types.flatMap((type) =>
      LAYER_STATS[type]
        .map((key) => `${type}.${key}` as StatRef)
        .filter((ref) => !items.includes(ref)),
    );
    return html`
      ${this.form(cardSchema(types), this.config, (value) =>
        this.emit(defined({ ...this.config, ...value })),
      )}
      <section>
        <h3>${t("editor.layers")}</h3>
        ${this.renderList(this.layerList())}
        <div class="add">
          ${LAYER_TYPES.filter((type) => !types.includes(type)).map((type) =>
            this.addButton(t(`editor.add_${type}`), () => this.addLayer(type)),
          )}
        </div>
        <p class="helper">${t("editor.layers_helper")}</p>
      </section>
      <section>
        <h3>${t("editor.footer")}</h3>
        ${
          this.footer === "none"
            ? html`<p class="helper">${t("editor.footer_hidden")}</p>`
            : this.renderList(this.footerList())
        }
        <div class="add">
          ${free.map((ref) => this.addButton(t(ref), () => this.addItem(ref)))}
          ${this.addButton(t("editor.add_entity"), () => this.addItem({ entity: "" }))}
        </div>
        <p class="helper">${t("editor.footer_helper")}</p>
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
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .item {
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
    }
    .row {
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 56px;
      padding: 0 4px;
    }
    .type {
      display: inline-flex;
      margin: 0 12px 0 4px;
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
      font-size: var(--ha-font-size-s);
      color: var(--secondary-text-color);
    }
    .helper {
      margin: 4px 16px 0;
    }
    .form {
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
    .handle:not([disabled]) {
      cursor: grab;
    }
    .icon-button:not([disabled]):hover,
    .text-button:hover {
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
    }
    .add {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 8px;
      margin-top: 8px;
    }
    .text-button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 0 16px 0 12px;
      height: 36px;
      border-radius: 18px;
      color: var(--primary-color);
      font-weight: var(--ha-font-weight-medium);
    }
  `;
}

if (!customElements.get("vitrine-compass-editor"))
  customElements.define("vitrine-compass-editor", CompassEditor);
