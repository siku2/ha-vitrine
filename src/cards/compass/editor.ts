import { LitElement, type TemplateResult, css, html, nothing } from "lit";
import type { Icon } from "~/design/icon";
import { entityName } from "~/ha/entity";
import { formText } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { type FooterItem, checkEditable } from "./config";
import { cardSchema, entityItemSchema } from "./form";
import {
  KINDS,
  LAYER_TYPES,
  type LayerType,
  freeId,
  layerId,
  statKey,
  statLabel,
  statLayer,
  statRef,
} from "./layers";

type Data = Record<string, unknown>;
type Layer = Data & { type: LayerType };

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

interface DropdownSelect {
  detail: { item: { value: string } };
}

// HA's form can't edit a list of different layers. Each layer gets its own form.
// The controls are HA's own. HA's card editor loads them before it asks for this one.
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
    if (footer) return footer;
    return this.layers.flatMap((l) => {
      const kind = KINDS[l.type] as { defaults(c: Data): readonly string[] };
      return kind.defaults(l).map((key) => statRef(layerId(l), key));
    });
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
    const ids = new Set(layers.map(layerId));
    const { header, footer } = this.config ?? {};
    const keep = (item: FooterItem) => typeof item !== "string" || ids.has(statLayer(item));
    this.emit(
      defined({
        ...this.config,
        layers,
        header: ids.has(header as string) || header === "none" ? header : undefined,
        footer: Array.isArray(footer) ? this.kept((footer as FooterItem[]).filter(keep)) : footer,
      }),
    );
  }

  // An empty list would fall back to the defaults, so it hides the footer.
  private kept(items: FooterItem[]): FooterItem[] | "none" {
    return items.length > 0 ? items : "none";
  }

  private setItems(items: FooterItem[]) {
    this.emit({ ...this.config, footer: this.kept(items) });
  }

  private addLayer = (e: DropdownSelect) => {
    const type = e.detail.item.value as LayerType;
    const id = freeId(type, this.layers.map(layerId));
    const layer: Layer = {
      type,
      ...(id ? { id } : {}),
      ...(this.hass ? KINDS[type].draft(this.hass) : {}),
    };
    this.setOpen("layers", this.layers.length);
    this.setLayers([...this.layers, layer]);
  };

  private addItem = (e: DropdownSelect) => {
    const value = e.detail.item.value;
    if (value === "entity") {
      this.setOpen("footer", this.items.length);
      this.setItems([...this.items, { entity: "" }]);
    } else this.setItems([...this.items, value]);
  };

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

  // The card's own options show the values in effect, but only write the ones the user changed.
  private cardForm() {
    const c = this.config ?? {};
    const first = this.layers[0];
    const shown: Data = { header: first && layerId(first), image_rotation: 0, ...c };
    // HA's media field doesn't take plain URLs.
    if (typeof c.image === "string") shown.image = { media_content_id: c.image };
    return this.form(
      cardSchema(this.layers.map((l) => ({ value: layerId(l), label: this.layerName(l) }))),
      shown,
      (value) => {
        // Cleared fields are missing from the value.
        const next: Data = { ...value };
        for (const [key, v] of Object.entries(shown)) if (next[key] === v) next[key] = c[key];
        this.emit(defined(next));
      },
    );
  }

  private entityText(id: unknown, name?: string): string {
    if (typeof id !== "string" || !id || !this.hass) return "";
    return entityName(this.hass, id, name) ?? id;
  }

  // Layers of the same type also show what they are for.
  private layerName(layer: Layer): string {
    const kind = KINDS[layer.type];
    const alone = this.layers.filter((l) => l.type === layer.type).length <= 1;
    const about = alone || !this.hass ? "" : kind.describe(this.hass, layer);
    return about ? `${kind.label()}: ${about}` : kind.label();
  }

  private layerList(): List {
    const layers = this.layers;
    return {
      key: "layers",
      rows: layers.map((layer, i) => {
        const kind = KINDS[layer.type];
        return {
          icon: html`<ha-icon icon=${kind.icon}></ha-icon>`,
          label: kind.label(),
          secondary: this.hass ? kind.describe(this.hass, layer) : "",
          form: () =>
            this.form(kind.form(), layer, (value) => {
              const next = { ...(kind.revise?.(layer, value) ?? value), type: layer.type };
              this.setLayers(layers.map((l, j) => (j === i ? next : l)));
            }),
          removable: layers.length > 1,
        };
      }),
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
          // The layer or value may not exist in a config from the code editor.
          const layer = this.layers.find((l) => layerId(l) === statLayer(item));
          return {
            icon: html`<ha-icon
              icon=${layer ? KINDS[layer.type].icon : "mdi:shape-outline"}
            ></ha-icon>`,
            label: (layer && statLabel(layer.type, statKey(item))) ?? item,
            secondary: layer ? this.layerName(layer) : "",
            removable: true,
          };
        }
        // While the user picks the entity, the item has none.
        const entity = item.entity ?? "";
        const st = entity ? this.hass?.states[entity] : undefined;
        return {
          icon: st
            ? html`<ha-state-icon .stateObj=${st}></ha-state-icon>`
            : html`<ha-icon icon="mdi:shape-outline"></ha-icon>`,
          label: this.entityText(entity, item.name) || t("editor.footer_entity"),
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
    if (from === to) return;
    this.setOpen(list.key, follow(this.openIndex(list.key), from, to));
    list.move(from, to);
  }

  // HA's sortable list only drags. The handle also moves its row with the arrow keys.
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

  private iconButton(label: string, icon: Icon, click: () => void, disabled = false) {
    return html`<ha-icon-button .label=${label} ?disabled=${disabled} @click=${click}>
      <ha-icon icon=${icon}></ha-icon>
    </ha-icon-button>`;
  }

  private renderRow(list: List, row: Row, i: number, open: boolean) {
    return html`<div class="item">
      <div class="row">
        <div
          class="handle"
          role="button"
          tabindex="0"
          aria-label=${t("editor.drag")}
          title=${t("editor.drag")}
          @keydown=${(e: KeyboardEvent) => this.keyMove(list, i, e)}
        >
          <ha-icon icon="mdi:drag-horizontal-variant"></ha-icon>
        </div>
        <span class="type">${row.icon}</span>
        <div class="text">
          <span>${row.label}</span>
          <span class="secondary">${row.secondary}</span>
        </div>
        ${
          row.form
            ? this.iconButton(t("editor.edit"), open ? "mdi:chevron-up" : "mdi:pencil", () =>
                this.setOpen(list.key, open ? undefined : i),
              )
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
    return html`<ha-sortable
      handle-selector=".handle"
      @item-moved=${(e: CustomEvent<{ oldIndex: number; newIndex: number }>) =>
        this.move(list, e.detail.oldIndex, e.detail.newIndex)}
    >
      <div class="list" data-list=${list.key}>
        ${list.rows.map((row, i) => this.renderRow(list, row, i, open === i))}
      </div>
    </ha-sortable>`;
  }

  private addMenu(
    label: string,
    options: { value: string; label: string }[],
    select: (e: DropdownSelect) => void,
  ) {
    if (options.length === 0) return nothing;
    return html`<ha-dropdown @wa-select=${select}>
      <ha-button slot="trigger" appearance="filled" size="s">
        <ha-icon icon="mdi:plus" slot="start"></ha-icon>${label}
      </ha-button>
      ${options.map((o) => html`<ha-dropdown-item .value=${o.value}>${o.label}</ha-dropdown-item>`)}
    </ha-dropdown>`;
  }

  protected render() {
    if (!this.hass || !this.config) return nothing;
    const types = this.layers.map((l) => l.type);
    const items = this.items;
    const free = this.layers.flatMap((l) => {
      const kind = KINDS[l.type] as { available(c: Data): readonly string[] };
      return kind
        .available(l)
        .map((key) => ({
          value: statRef(layerId(l), key),
          label: `${statLabel(l.type, key)} (${this.layerName(l)})`,
        }))
        .filter((o) => !items.includes(o.value));
    });
    return html`
      ${this.cardForm()}
      <section>
        <h3>${t("editor.layers")}</h3>
        ${this.renderList(this.layerList())}
        ${this.addMenu(
          t("editor.add_layer"),
          LAYER_TYPES.filter((type) => KINDS[type].repeatable || !types.includes(type)).map(
            (type) => ({
              value: type,
              label: KINDS[type].label(),
            }),
          ),
          this.addLayer,
        )}
        <p class="helper">${t("editor.layers_helper")}</p>
      </section>
      <section>
        <h3>${t("editor.footer")}</h3>
        ${
          this.footer === "none"
            ? html`<p class="helper">${t("editor.footer_hidden")}</p>`
            : this.renderList(this.footerList())
        }
        ${this.addMenu(
          t("editor.add_footer"),
          [...free, { value: "entity", label: t("editor.footer_entity") }],
          this.addItem,
        )}
        <p class="helper">${t("editor.footer_helper")}</p>
      </section>
    `;
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-6);
    }
    h3 {
      margin: 0 0 var(--ha-space-2);
      font-size: var(--ha-font-size-l);
      font-weight: var(--ha-font-weight-medium);
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-2);
    }
    .item {
      border: 1px solid var(--outline-color);
      border-radius: var(--ha-border-radius-lg);
    }
    .row {
      display: flex;
      align-items: center;
      min-height: var(--ha-space-12);
      padding-inline: var(--ha-space-1);
    }
    .handle {
      display: inline-flex;
      padding: var(--ha-space-2);
      cursor: grab;
      color: var(--secondary-text-color);
      border-radius: var(--ha-border-radius-sm);
      outline: none;
    }
    .handle:focus-visible {
      box-shadow: inset 0 0 0 2px var(--primary-color);
    }
    .handle > * {
      pointer-events: none;
    }
    .type {
      display: inline-flex;
      margin-inline-end: var(--ha-space-3);
      color: var(--secondary-text-color);
    }
    .text {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
      font-size: var(--ha-font-size-l);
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
      margin: var(--ha-space-1) var(--ha-space-4) 0;
    }
    .form {
      padding: var(--ha-space-2) var(--ha-space-4) var(--ha-space-4);
      border-top: 1px solid var(--outline-color);
    }
    ha-icon-button {
      color: var(--secondary-text-color);
    }
    ha-dropdown {
      display: inline-block;
      margin-top: var(--ha-space-2);
    }
  `;
}

if (!customElements.get("vitrine-compass-editor"))
  customElements.define("vitrine-compass-editor", CompassEditor);
