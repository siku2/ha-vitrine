import { LitElement, css, html, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { missingValue } from "~/components/quantity";
import "~/components/sparkline";
import { type CssColor, cssVar } from "~/design/color";
import { levelStyles, stepAt, stepColor } from "~/design/level";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/actions";
import type { ConfigForm } from "~/ha/form";
import { readNumber } from "~/ha/entity";
import { type Quantity, formatEntity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { type Sample, bucket, fetchSamples } from "~/ha/history";
import { type SpotlightConfig, parseConfig } from "./config";
import { spotlightForm } from "./form";
import { type Reading, type Resolved, resolve, resolvedEntities } from "./readings";
import { stubConfig } from "./stub";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
const ICON = cssVar("--vitrine-spot-icon");
const DISABLED = cssVar("--vitrine-disabled");

// About two points per hour, which keeps the line smooth for slow sensors like radon.
const bucketCount = (hours: number): number => Math.min(96, Math.max(24, Math.round(hours * 2)));

const activate = (ev: KeyboardEvent): void => {
  if (ev.key !== "Enter" && ev.key !== " ") return;
  ev.preventDefault();
  (ev.currentTarget as HTMLElement).click();
};

export class SpotlightCard extends LitElement {
  private config?: SpotlightConfig;
  private _hass?: HomeAssistant;
  private resolved?: Resolved;
  // Null until the history for the current graph has loaded.
  private samples: Sample[] | null = null;
  private samplesKey = "";
  private loadedAt: Temporal.Instant | null = null;
  private timer?: ReturnType<typeof setInterval>;

  static getConfigForm(): ConfigForm {
    return spotlightForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<SpotlightConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    this.sync();
  }

  getCardSize(): number {
    const r = this.resolved;
    return 2 + (r?.graph ? 2 : 0) + (r && r.readings.length > 0 ? 2 : 0);
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  // HA sets a new `hass` for every state change in the instance. Most of them don't concern this card.
  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    if (old && !this.affects(old, hass)) return;
    this.sync();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => this.load(), REFRESH.total("milliseconds"));
    const age = this.loadedAt?.until(Temporal.Now.instant());
    if (!age || Temporal.Duration.compare(age, REFRESH) > 0) this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  private affects(old: HomeAssistant, hass: HomeAssistant): boolean {
    if (old.locale !== hass.locale || old.themes !== hass.themes) return true;
    if (this.config?.device && (old.entities !== hass.entities || old.devices !== hass.devices))
      return true;
    if (!this.resolved) return true;
    return resolvedEntities(this.resolved).some((id) => old.states[id] !== hass.states[id]);
  }

  private sync(): void {
    const hass = this._hass;
    if (!hass || !this.config) return;
    this.resolved = resolve(hass, this.config);
    const g = this.resolved.graph;
    const key = g ? `${g.entity}|${g.hours}` : "";
    if (key !== this.samplesKey) {
      this.samplesKey = key;
      this.samples = null;
      this.load();
    }
    this.requestUpdate();
  }

  // A failed request leaves the graph as it is until the next refresh.
  private async load(): Promise<void> {
    const hass = this._hass;
    const g = this.resolved?.graph;
    if (!hass || !g || !this.isConnected) return;
    const key = this.samplesKey;
    const now = Temporal.Now.instant();
    this.loadedAt = now;
    try {
      const step = Temporal.Duration.from({
        minutes: Math.round((g.hours * 60) / bucketCount(g.hours)),
      });
      const samples = await fetchSamples(hass, g.entity, now.subtract({ hours: g.hours }), step);
      if (key !== this.samplesKey) return;
      this.samples = samples;
      this.requestUpdate();
    } catch {
      this.loadedAt = null;
    }
  }

  private color(hass: HomeAssistant, r: Reading): CssColor {
    const v = readNumber(hass, r.entity);
    if (v === null) return DISABLED;
    const step = stepAt(r.steps, v);
    return (step && stepColor(step)) ?? ICON;
  }

  private name(hass: HomeAssistant, r: Reading): string {
    return r.name ?? hass.states[r.entity]?.attributes.friendly_name ?? r.entity;
  }

  // Separated value and unit may wrap onto two lines. Without a space between them, they stay together.
  private renderState(hass: HomeAssistant, parts: Quantity | null) {
    if (!parts) return missingValue(hass);
    const separated = parts.some((p) => p.type === "literal" && p.value.trim() === "");
    if (!separated) return html`<span>${parts.map((p) => p.value).join("")}</span>`;
    return parts
      .filter((p) => p.type !== "literal" || p.value.trim() !== "")
      .map((p) =>
        p.type === "unit"
          ? html`<span class="unit">${p.value}</span>`
          : html`<span>${p.value}</span>`,
      );
  }

  private renderHeader(hass: HomeAssistant, r: Resolved) {
    const spot = r.spotlight;
    if (!spot) return html`<div class="header"><div class="name">${r.name}</div></div>`;
    return html`
      <div
        class="header interactive"
        role="button"
        tabindex="0"
        @click=${() => moreInfo(this, spot.entity)}
        @keydown=${activate}
      >
        <div class="info">
          <div class="name">${r.name}</div>
          <div class="value">${this.renderState(hass, formatEntity(hass, spot.entity))}</div>
        </div>
        <ha-state-icon
          class="icon"
          style="color: ${this.color(hass, spot)}"
          .hass=${hass}
          .stateObj=${hass.states[spot.entity]}
          .icon=${spot.icon}
        ></ha-state-icon>
      </div>
    `;
  }

  private renderGraph(hass: HomeAssistant, g: NonNullable<Resolved["graph"]>) {
    const now = Temporal.Now.instant();
    const to = now.epochMilliseconds;
    const from = now.subtract({ hours: g.hours }).epochMilliseconds;
    const current = readNumber(hass, g.entity);
    const samples = this.samples ?? [];
    const live: Sample[] =
      current === null || !this.samples ? samples : [...samples, [to, current]];
    // The header opens the same entity, so the graph is only a larger target for the pointer.
    return html`
      <vitrine-sparkline
        class="graph"
        .samples=${bucket(live, from, to, bucketCount(g.hours))}
        .steps=${g.steps}
        .reference=${g.reference ? readNumber(hass, g.reference) : null}
        .fill=${g.fill}
        @click=${() => moreInfo(this, g.entity)}
      ></vitrine-sparkline>
    `;
  }

  private renderReadings(hass: HomeAssistant, readings: Reading[]) {
    return html`
      <div class="readings">
        ${repeat(
          readings,
          (r) => r.entity,
          (r) => {
            const name = this.name(hass, r);
            return html`
              <div
                class="reading interactive"
                role="button"
                tabindex="0"
                title=${name}
                @click=${() => moreInfo(this, r.entity)}
                @keydown=${activate}
              >
                <ha-state-icon
                  style="color: ${this.color(hass, r)}"
                  .hass=${hass}
                  .stateObj=${hass.states[r.entity]}
                  .icon=${r.icon}
                ></ha-state-icon>
                <span class="sr-only">${name}</span>
                <div class="state">${this.renderState(hass, formatEntity(hass, r.entity))}</div>
              </div>
            `;
          },
        )}
      </div>
    `;
  }

  protected render() {
    const hass = this._hass;
    const r = this.resolved;
    if (!hass || !r) return nothing;
    return html`
      <ha-card>
        ${this.renderHeader(hass, r)} ${r.graph ? this.renderGraph(hass, r.graph) : nothing}
        ${r.readings.length > 0 ? this.renderReadings(hass, r.readings) : nothing}
      </ha-card>
    `;
  }

  static styles = [
    tokens,
    levelStyles,
    css`
      :host {
        display: block;
        --vitrine-spot-icon: var(--state-icon-color, #44739e);
      }
      ha-card {
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .interactive {
        cursor: pointer;
        outline: none;
      }
      .interactive:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .header {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: var(--vitrine-spacing) var(--vitrine-spacing) 0;
        border-radius: var(--vitrine-radius) var(--vitrine-radius) 0 0;
      }
      .info {
        flex: 1;
        min-width: 0;
      }
      .name {
        font-size: 16px;
        line-height: 24px;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text-secondary);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        column-gap: 4px;
        font-size: 28px;
        line-height: 36px;
        color: var(--vitrine-text);
      }
      .value .unit {
        font-size: 18px;
        color: var(--vitrine-text-secondary);
      }
      .icon {
        flex: none;
        margin-top: 2px;
        --mdc-icon-size: 24px;
      }
      .graph {
        flex: 1;
        min-height: var(--vitrine-spot-graph-height, 96px);
        margin-top: 8px;
        cursor: pointer;
      }
      .readings {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(44px, 1fr));
        gap: 4px;
        padding: 8px;
      }
      .reading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        min-width: 0;
        padding: 6px 2px;
        border-radius: var(--vitrine-radius);
        transition: background-color var(--vitrine-fade);
      }
      .reading:hover {
        background: color-mix(
          in srgb,
          var(--vitrine-text) calc(var(--vitrine-hover-opacity) * 100%),
          transparent
        );
      }
      .reading ha-state-icon {
        --mdc-icon-size: 24px;
      }
      .state {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        column-gap: 0.25em;
        font-size: 14px;
        line-height: 18px;
        text-align: center;
        color: var(--vitrine-text);
      }
      .state span {
        white-space: nowrap;
      }
      .state .unit {
        color: var(--vitrine-text-secondary);
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
    `,
  ];
}
