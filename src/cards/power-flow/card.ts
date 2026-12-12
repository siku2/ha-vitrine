import { LitElement, css, html, nothing, svg } from "lit";
import { repeat } from "lit/directives/repeat.js";
import type { FlowPath } from "~/components/curve";
import {
  DotCanvas,
  type DotLayer,
  FlowDots,
  flowLine,
  flowLineStyles,
} from "~/components/flow-line";
import { type RingSegment, ring, ringStyles } from "~/components/ring";
import {
  missingValue,
  quantity,
  quantityText,
  svgMissingValue,
  svgQuantity,
} from "~/components/quantity";
import "~/components/vitrine-tile";
import { type CssColor, cssVar, mix, shade, userColor } from "~/design/color";
import { applyEnergyColors, energyColor, energyStyles } from "~/design/energy";
import { localize } from "~/i18n";
import { FrameLoop, approach, easeFactor } from "~/design/motion";
import { PERCENT, POWER } from "~/design/units";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/actions";
import type { ConfigForm } from "~/ha/form";
import { type EnergyPrefs, fetchEnergyPrefs } from "~/ha/energy";
import { entityName, readNumber, readQuantity } from "~/ha/entity";
import { formatQuantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { type LabelKey, type PowerFlowConfig, parseConfig } from "./config";
import { powerFlowForm } from "./form";
import { selectConsumers } from "./consumers";
import {
  type Meter,
  type Sources,
  readMeter,
  readSoc,
  resolveSources,
  sourceEntities,
} from "./sources";
import { stubConfig } from "./stub";
import {
  CX,
  CY,
  H,
  ICON_CY,
  type Layout,
  type Row,
  TILE_H,
  W,
  layoutFor,
  rowLayout,
} from "./layout";

type Kind = "solar" | "grid" | "battery" | "consumer" | "other";

interface Spec {
  id: string;
  kind: Kind;
  entity?: string;
  name: string;
  icon?: string;
  color: CssColor;
  power: number;
  available: boolean;
  // Whether positive power flows into the ring.
  inbound: boolean;
}

interface Motion {
  x: number;
  angle: number;
  width: number;
  opacity: number;
  power: number;
}

const EPS: Motion = { x: 0.05, angle: 0.01, width: 0.05, opacity: 0.002, power: 0.5 };
const LAYOUT_KEYS = ["x", "angle", "width", "opacity"] as const;
// Changing numbers are only readable at a low rate, and every text change costs a layout pass.
const VALUE_FRAME_MS = 66;
const CONSUMER_DOTS = mix(cssVar("--vitrine-text-secondary"), 70);
const DISABLED = cssVar("--vitrine-disabled");
const DEFAULT_THRESHOLD = 10;
const PREFS_RETRY_MS = 30_000;

interface FlowNode extends Spec {
  row: Row;
  cur: Motion;
  target: Motion;
  curve: FlowPath;
  curveKey: string;
  flow: FlowDots;
}

type TotalKey = "autarky" | "production" | "consumption";

// `target` is null when the value can't be calculated.
interface Total {
  cur: number | null;
  target: number | null;
}

const flowPower = (spec: Spec, power: number): number => (spec.inbound ? power : -power);

const mdiBattery = (soc: number): string => {
  const level = Math.round(Math.min(100, Math.max(0, soc)) / 10) * 10;
  if (level === 0) return "mdi:battery-outline";
  return level === 100 ? "mdi:battery" : `mdi:battery-${level}`;
};

let motionQuery: MediaQueryList | undefined;
const reducedMotion = (): boolean =>
  (motionQuery ??= matchMedia("(prefers-reduced-motion: reduce)")).matches;

export class PowerFlowCard extends LitElement {
  private config?: PowerFlowConfig;
  private layout: Layout = layoutFor("curved");
  private _hass?: HomeAssistant;
  private nodes = new Map<string, FlowNode>();
  private shown = new Set<string>();
  private totals: Record<TotalKey, Total> = {
    autarky: { cur: null, target: null },
    production: { cur: null, target: null },
    consumption: { cur: null, target: null },
  };
  private prefs?: EnergyPrefs;
  private prefsRequested = false;
  // Without a full config, the card waits for the first request, so tiles from the energy dashboard don't pop in.
  private prefsSettled = false;
  private sources?: Sources;
  private soc: number | null = null;
  private visible = true;
  private observedWrap?: Element;
  private dots?: DotCanvas;
  private sinceRender = 0;
  private valuesStale = false;
  private loop = new FrameLoop(this, (dt) => this.step(dt));
  private resize = new ResizeObserver((entries) => {
    const entry = entries.at(-1);
    if (!entry) return;
    const { width, height } = entry.contentRect;
    this.style.setProperty("--u", `${width / W}px`);
    this.dots?.resize(width, height);
    this.startLoop();
  });
  private visibility = new IntersectionObserver((entries) => {
    this.visible = entries.at(-1)?.isIntersecting ?? true;
    this.startLoop();
  });

  static getConfigForm(): ConfigForm {
    return powerFlowForm();
  }

  static getStubConfig(hass: HomeAssistant): Promise<Omit<PowerFlowConfig, "type">> {
    return stubConfig(hass);
  }

  // Existing nodes stay in place when the config changes, which avoids restarting their animations.
  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    this.sources = resolveSources(this.config, this.prefs);
    applyEnergyColors(this, this.config.colors);
    this.layout = layoutFor(this.config.lines ?? "curved");
    for (const node of this.nodes.values()) node.curveKey = "";
    this.dots?.clearColors();
    this.sync();
  }

  getCardSize(): number {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  // HA sets a new `hass` for every state change in the instance. Most of them don't concern this card.
  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    if (!this.prefsRequested) void this.loadPrefs();
    if (old?.themes !== hass.themes) this.dots?.clearColors();
    if (old && !this.affects(old, hass)) return;
    this.sync();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.visibility.observe(this);
    this.observeWrap();
    this.startLoop();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.visibility.disconnect();
    this.resize.disconnect();
    this.observedWrap = undefined;
  }

  protected updated(): void {
    this.observeWrap();
  }

  // The wrapper only exists once both config and hass are set.
  private observeWrap(): void {
    if (this.observedWrap) return;
    const wrap = this.renderRoot?.querySelector(".wrap");
    if (!wrap) return;
    this.dots = new DotCanvas(
      wrap.querySelector("canvas")!,
      wrap.querySelector<HTMLElement>(".probe")!,
      W,
    );
    this.resize.observe(wrap);
    this.observedWrap = wrap;
  }

  private startLoop(): void {
    if (this.isConnected && this.visible) this.loop.start();
  }

  private get threshold(): number {
    return this.config?.threshold ?? DEFAULT_THRESHOLD;
  }

  private affects(old: HomeAssistant, hass: HomeAssistant): boolean {
    if (old.locale !== hass.locale || old.themes !== hass.themes) return true;
    return this.entities().some((id) => old.states[id] !== hass.states[id]);
  }

  private entities(): string[] {
    if (!this.sources) return [];
    const autarky = this.config?.autarky;
    return [...sourceEntities(this.sources), ...(autarky ? [autarky] : [])];
  }

  // A failed request is retried with a later hass update, like after a reconnect.
  private async loadPrefs(): Promise<void> {
    this.prefsRequested = true;
    const prefs = await fetchEnergyPrefs(this._hass!);
    this.prefsSettled = true;
    if (prefs) {
      this.prefs = prefs;
      if (this.config) this.sources = resolveSources(this.config, prefs);
    } else setTimeout(() => (this.prefsRequested = false), PREFS_RETRY_MS);
    this.sync();
  }

  private label(hass: HomeAssistant, key: LabelKey): string {
    const custom = this.config?.labels?.[key];
    if (custom) return custom;
    return key === "unavailable" ? hass.localize("state.default.unavailable") : localize(key);
  }

  private specs(hass: HomeAssistant, c: PowerFlowConfig, src: Sources) {
    const name = (entity: string, fallback?: string) =>
      entityName(hass, entity, fallback || undefined) ?? entity;
    const solar = energyColor("solar");
    const consumerColor = energyColor("consumer");
    const read = (entity: string | undefined) => {
      const power = readQuantity(hass, entity, POWER, "W");
      return { power: power ?? 0, available: power !== null };
    };

    const meter = (m: Meter) => {
      const power = readMeter(hass, m);
      // A sum of several sensors has no entity to open.
      const entity = m.terms.length === 1 ? m.terms[0]!.entity : undefined;
      return { entity, power: power ?? 0, available: power !== null };
    };

    const top: Spec[] = src.producers.map((p, i) => ({
      id: `solar:${p.entity}`,
      kind: "solar",
      entity: p.entity,
      name: name(p.entity, p.name),
      icon: p.icon ?? "mdi:solar-power-variant",
      color: p.color ? userColor(p.color) : shade(solar, i),
      ...read(p.entity),
      inbound: true,
    }));
    const production = top.reduce((a, s) => a + Math.max(s.power, 0), 0);

    const grid: Spec | undefined = src.grid && {
      id: "grid",
      kind: "grid",
      name: this.label(hass, "grid"),
      icon: "mdi:transmission-tower",
      color: energyColor("grid"),
      ...meter(src.grid),
      inbound: true,
    };

    const soc = readSoc(hass, src.soc);
    const battery: Spec | undefined = src.battery && {
      id: "battery",
      kind: "battery",
      name: this.label(hass, "battery"),
      icon: soc === null ? "mdi:home-battery-outline" : mdiBattery(soc),
      color: energyColor("battery"),
      ...meter(src.battery),
      inbound: false,
    };

    // A missing grid or battery counts as 0 W, an unavailable one makes the balance unknown.
    const gridOk = !grid || grid.available;
    const house = src.house ? read(src.house) : undefined;
    const consumption = house
      ? house.available
        ? house.power
        : null
      : !src.incomplete && gridOk && (!battery || battery.available)
        ? Math.max(0, production + (grid?.power ?? 0) - (battery?.power ?? 0))
        : null;

    const devices = src.devices.map((d) => ({
      ...d,
      power: readQuantity(hass, d.entity, POWER, "W") ?? 0,
    }));
    const consumers = selectConsumers(devices, this.shown, this.threshold, c.max_consumers ?? 3);

    const bottom: Spec[] = consumers.map((d) => ({
      id: `consumer:${d.entity}`,
      kind: "consumer",
      entity: d.entity,
      name: name(d.entity, d.name),
      color: consumerColor,
      power: d.power,
      available: true,
      inbound: false,
    }));
    const shownPower = consumers.reduce((a, d) => a + Math.max(d.power, 0), 0);
    bottom.push({
      id: "other",
      kind: "other",
      entity: src.house,
      name: this.label(hass, consumers.length > 0 ? "other" : "house"),
      icon: "mdi:home-outline",
      color: consumerColor,
      power: consumption === null ? 0 : Math.max(0, consumption - shownPower),
      available: consumption !== null,
      inbound: false,
    });

    // Same formula as the self-sufficiency gauge of the HA energy dashboard.
    const autarky =
      readNumber(hass, c.autarky) ??
      (consumption !== null && consumption > 0 && gridOk && !src.incomplete
        ? (1 - Math.min(1, Math.max(grid?.power ?? 0, 0) / consumption)) * 100
        : null);

    const rows: Record<Row, Spec[]> = {
      top,
      bottom,
      left: battery ? [battery] : [],
      right: grid ? [grid] : [],
    };
    return {
      soc,
      rows,
      totals: { autarky, production, consumption } satisfies Record<TotalKey, number | null>,
    };
  }

  private sync(): void {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c || !this.sources) return;
    if (!this.prefsSettled && !(c.producers && c.grid && c.battery)) return;
    const { soc, rows, totals } = this.specs(hass, c, this.sources);
    this.soc = soc;
    const seen = new Set<string>();

    for (const [row, specs] of Object.entries(rows) as [Row, Spec[]][]) {
      specs.forEach((spec, i) => {
        const target: Motion = {
          ...rowLayout(row, specs.length, i),
          opacity: 1,
          power: spec.power,
        };
        seen.add(spec.id);
        const node = this.nodes.get(spec.id);
        if (node) {
          Object.assign(node, spec, { target });
          return;
        }
        const curve = this.layout.line(row, target.x, target.angle);
        const flow = new FlowDots();
        if (Math.abs(spec.power) >= this.threshold && !reducedMotion())
          flow.fill(flowPower(spec, spec.power), curve.length);
        this.nodes.set(spec.id, {
          ...spec,
          row,
          cur: { ...target, opacity: 0 },
          target,
          curve,
          curveKey: "",
          flow,
        });
      });
    }
    for (const [id, node] of this.nodes) {
      if (!seen.has(id)) node.target = { ...node.target, opacity: 0, power: 0 };
    }

    for (const key of Object.keys(totals) as TotalKey[]) {
      const total = this.totals[key];
      total.target = totals[key];
      if (total.target === null) total.cur = null;
      else total.cur ??= total.target;
    }

    this.requestUpdate();
    this.startLoop();
  }

  // Lit only re-renders while values ease. The dots are drawn on the canvas every frame.
  private step(dt: number): boolean {
    if (!this.visible) return false;
    const k = easeFactor(dt);
    const still = reducedMotion();
    let layoutMoving = false;
    let valuesMoving = false;
    let flowing = false;
    for (const [id, node] of this.nodes) {
      for (const key of LAYOUT_KEYS) {
        node.cur[key] = approach(node.cur[key], node.target[key], k, EPS[key]);
        if (node.cur[key] !== node.target[key]) layoutMoving = true;
      }
      node.cur.power = approach(node.cur.power, node.target.power, k, EPS.power);
      if (node.cur.power !== node.target.power) valuesMoving = true;
      if (node.target.opacity === 0 && node.cur.opacity === 0) {
        this.nodes.delete(id);
        layoutMoving = true;
        continue;
      }
      const curveKey = `${node.cur.x},${node.cur.angle}`;
      if (curveKey !== node.curveKey) {
        node.curve = this.layout.line(node.row, node.cur.x, node.cur.angle);
        node.curveKey = curveKey;
      }
      const power =
        !still && Math.abs(node.cur.power) >= this.threshold ? flowPower(node, node.cur.power) : 0;
      node.flow.step(dt / 1000, power, node.curve.length);
      if (!node.flow.settled || power !== 0) flowing = true;
    }
    for (const [key, total] of Object.entries(this.totals)) {
      if (total.cur === null || total.target === null) continue;
      total.cur = approach(total.cur, total.target, k, key === "autarky" ? 0.05 : 0.5);
      if (total.cur !== total.target) valuesMoving = true;
    }
    this.sinceRender += dt;
    // Values render at a lower rate, plus once more when they settle.
    const renderValues = valuesMoving ? this.sinceRender >= VALUE_FRAME_MS : this.valuesStale;
    if (layoutMoving || renderValues) {
      this.requestUpdate();
      this.sinceRender = 0;
      this.valuesStale = false;
    } else if (valuesMoving) {
      this.valuesStale = true;
    }
    this.dots?.draw(this.dotLayers());
    return layoutMoving || valuesMoving || this.valuesStale || flowing;
  }

  private dotLayers(): DotLayer[] {
    return [...this.nodes.values()].map((n) => ({
      path: n.curve,
      flow: n.flow,
      color: n.row === "bottom" ? CONSUMER_DOTS : n.color,
      opacity: n.cur.opacity,
    }));
  }

  private segments(): RingSegment[] {
    const out: RingSegment[] = [];
    for (const node of this.nodes.values()) {
      if (node.kind === "solar")
        out.push({ color: node.color, value: node.cur.power * node.cur.opacity });
    }
    const battery = this.nodes.get("battery");
    if (battery) out.push({ color: battery.color, value: -battery.cur.power });
    const grid = this.nodes.get("grid");
    if (grid) out.push({ color: grid.color, value: grid.cur.power });
    return out;
  }

  private tileState(hass: HomeAssistant, node: FlowNode): string {
    if (!node.available) return this.label(hass, "unavailable");
    return quantityText(formatQuantity(hass, Math.abs(node.cur.power), POWER));
  }

  // Battery and grid flow both ways.
  private tileArrow(node: FlowNode) {
    if (node.row !== "left" && node.row !== "right") return undefined;
    if (!node.available || Math.abs(node.cur.power) < this.threshold) return undefined;
    const intoRing = flowPower(node, node.cur.power) > 0;
    const pointsRight = node.row === "left" ? intoRing : !intoRing;
    const direction =
      node.kind === "battery"
        ? intoRing
          ? "discharging"
          : "charging"
        : intoRing
          ? "importing"
          : "exporting";
    return {
      icon: pointsRight ? "mdi:arrow-right" : "mdi:arrow-left",
      label: localize(direction),
      end: node.row === "left",
    };
  }

  private total(hass: HomeAssistant, key: "production" | "consumption") {
    const value = this.totals[key].cur;
    return value === null
      ? missingValue(hass)
      : quantity(formatQuantity(hass, Math.abs(value), POWER));
  }

  private svgTotal(hass: HomeAssistant, key: "production" | "consumption") {
    const value = this.totals[key].cur;
    return value === null
      ? svgMissingValue(hass)
      : svgQuantity(formatQuantity(hass, Math.abs(value), POWER));
  }

  private renderBusTotals(hass: HomeAssistant) {
    const y = this.layout.totalY;
    if (y === undefined) return nothing;
    return html`
      <div
        class="total"
        style="top: ${(y / H) * 100}%"
        title=${this.label(hass, "production")}
        aria-hidden="true"
      >
        ${this.total(hass, "production")}
      </div>
      <div
        class="total"
        style="top: ${((H - y) / H) * 100}%"
        title=${this.label(hass, "consumption")}
        aria-hidden="true"
      >
        ${this.total(hass, "consumption")}
      </div>
    `;
  }

  // Text that follows the outside of the ring, upright at the top and at the bottom.
  private renderArcTotals(hass: HomeAssistant) {
    if (this.layout.totalY !== undefined) return nothing;
    const tr = this.layout.ring.r + 14;
    const top = `M${CX - tr},${CY} A${tr},${tr} 0 0 1 ${CX + tr},${CY}`;
    const bottom = `M${CX - tr},${CY} A${tr},${tr} 0 0 0 ${CX + tr},${CY}`;
    return svg`
      <path id="arc-top" d=${top} fill="none"></path>
      <path id="arc-bottom" d=${bottom} fill="none"></path>
      <text class="arc-total" aria-hidden="true">
        <title>${this.label(hass, "production")}</title>
        <textPath href="#arc-top" startOffset="50%">${this.svgTotal(hass, "production")}</textPath>
      </text>
      <text class="arc-total" aria-hidden="true">
        <title>${this.label(hass, "consumption")}</title>
        <textPath href="#arc-bottom" startOffset="50%">${this.svgTotal(hass, "consumption")}</textPath>
      </text>
    `;
  }

  // The drawn totals have their label only as a tooltip, so screen readers get both from here.
  private renderTotalsForScreenReaders(hass: HomeAssistant) {
    return (["production", "consumption"] as const).map(
      (key) =>
        html`<span class="visually-hidden"
          >${this.label(hass, key)} ${this.total(hass, key)}</span
        >`,
    );
  }

  protected render() {
    const hass = this._hass;
    if (!hass || !this.config) return nothing;
    const nodes = [...this.nodes.values()];
    const soc = this.soc;
    const autarky = this.totals.autarky.cur;

    return html`
      <ha-card>
        <div class="wrap">
          <svg viewBox="0 0 ${W} ${H}">
            ${repeat(
              nodes,
              (n) => n.id,
              (n) => flowLine(n.curve, n.cur.opacity),
            )}
            ${ring(this.layout.ring, this.segments())} ${this.renderArcTotals(hass)}
          </svg>
          <canvas></canvas>
          <span class="probe"></span>
          ${this.renderBusTotals(hass)} ${this.renderTotalsForScreenReaders(hass)}
          <div class="center">
            <div class="value">
              ${autarky === null ? missingValue(hass) : quantity(formatQuantity(hass, autarky, PERCENT))}
            </div>
            <div class="label">${this.label(hass, "autarky")}</div>
          </div>
          ${repeat(
            nodes,
            (n) => n.id,
            (n) => {
              const interactive = n.entity !== undefined && n.target.opacity > 0;
              const arrow = this.tileArrow(n);
              return html`
                <vitrine-tile
                  class=${n.row}
                  style="left: ${(n.cur.x / W) * 100}%; width: calc(var(--u) * ${n.cur.width}); opacity: ${
                    n.cur.opacity
                  }; --tile-color: ${n.available ? n.color : DISABLED}"
                  .icon=${n.icon}
                  .hass=${hass}
                  .stateObj=${n.kind === "consumer" && n.entity ? hass.states[n.entity] : undefined}
                  .badge=${n.kind === "battery" && soc !== null ? quantityText(formatQuantity(hass, soc, PERCENT)) : undefined}
                  .interactive=${interactive}
                  .name=${n.name}
                  .state=${this.tileState(hass, n)}
                  .stateIcon=${arrow?.icon}
                  .stateIconLabel=${arrow?.label}
                  .stateIconEnd=${arrow?.end ?? false}
                  @click=${() => interactive && moreInfo(this, n.entity!)}
                ></vitrine-tile>
              `;
            },
          )}
        </div>
      </ha-card>
    `;
  }

  static styles = [
    tokens,
    energyStyles,
    ringStyles,
    flowLineStyles,
    css`
      :host {
        display: block;
        --u: 1px;
      }
      ha-card {
        padding: var(--vitrine-spacing);
      }
      /* Battery left and grid right are positions in the diagram, not reading order. */
      .wrap {
        direction: ltr;
        position: relative;
        width: 100%;
        aspect-ratio: ${W} / ${H};
      }
      svg,
      canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      svg {
        overflow: visible;
      }
      canvas {
        pointer-events: none;
      }
      .probe {
        display: none;
      }
      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      .total {
        position: absolute;
        left: calc(50% + var(--u) * 8);
        transform: translateY(-50%);
        font-size: max(10px, calc(var(--u) * 13));
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text-secondary);
        white-space: nowrap;
      }
      vitrine-tile {
        position: absolute;
        height: calc(var(--u) * ${TILE_H});
        font-size: max(10px, calc(var(--u) * 14));
        transform: translateX(-50%);
      }
      vitrine-tile.top {
        top: 0;
      }
      vitrine-tile.bottom {
        bottom: 0;
      }
      vitrine-tile.left,
      vitrine-tile.right {
        top: calc(var(--u) * ${CY - ICON_CY});
      }
      .center {
        position: absolute;
        left: ${(CX / W) * 100}%;
        top: ${(CY / H) * 100}%;
        transform: translate(-50%, -50%);
        text-align: center;
      }
      .center .value {
        font-size: calc(var(--u) * 26);
        line-height: 1.2;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text);
      }
      .center .unit {
        font-size: 0.6em;
        color: var(--vitrine-text-secondary);
      }
      .center .label {
        font-size: calc(var(--u) * 12);
        color: var(--vitrine-text-secondary);
      }
      .arc-total {
        font-size: 13px;
        font-weight: var(--vitrine-weight-medium);
        fill: var(--vitrine-text-secondary);
        text-anchor: middle;
        dominant-baseline: central;
      }
    `,
  ];
}
