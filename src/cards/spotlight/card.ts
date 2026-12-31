import { LitElement, css, html, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { extremes, extremesStyles } from "~/components/extremes";
import { Loader } from "~/components/loader";
import { missingValue } from "~/components/quantity";
import "~/components/sparkline";
import { loadTrend, pastValue, trend, trendStyles } from "~/components/trend";
import { type CssColor, cssVar } from "~/design/color";
import { toEpochMs } from "~/design/epoch";
import { levelStyles, stepAt, stepColor } from "~/design/level";
import { headerStyles } from "~/design/header";
import { interactiveStyles } from "~/design/interactive";
import { visuallyHiddenStyles } from "~/design/a11y";
import { tokens } from "~/design/tokens";
import { moreInfo } from "~/ha/more-info";
import type { ConfigForm } from "~/ha/form";
import { entityName, readNumber } from "~/ha/entity";
import { type Quantity, formatEntity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import {
  type Extremes,
  type Sample,
  bucket,
  extremesOf,
  fetchExtremes,
  fetchSamples,
} from "~/ha/history";
import { type SpotlightConfig, parseConfig } from "./config";
import { spotlightForm } from "./form";
import { DEFAULT_HOURS, type Reading, type Resolved, resolve, resolvedEntities } from "./readings";
import { stubConfig } from "./stub";
import { defaultScale } from "./tendency";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
const ICON = cssVar("--vitrine-spot-icon");
const DISABLED = cssVar("--vitrine-disabled");

// About two points per hour, which keeps the line smooth for slow sensors like radon.
const bucketCount = (hours: number): number => Math.min(96, Math.max(24, Math.round(hours * 2)));

export class SpotlightCard extends LitElement {
  private config?: SpotlightConfig;
  private _hass?: HomeAssistant;
  private resolved?: Resolved;
  private history = new Loader<Sample[]>(this, REFRESH);
  private recent = new Loader<Sample[]>(this, REFRESH);
  private range = new Loader<Extremes | null>(this, REFRESH);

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
    this.history.set(g && { key: `${g.entity}|${g.hours}`, load: () => this.loadGraph(g) });
    const entity = this.resolved.spotlight?.entity;
    const period = this.config.trend;
    this.recent.set(
      entity && period
        ? { key: `${entity}|${period}`, load: () => loadTrend(hass, entity, period) }
        : undefined,
    );
    const hours = this.config.hours_to_show ?? DEFAULT_HOURS;
    this.range.set(
      entity && this.config.min_max
        ? {
            key: `${entity}|${hours}`,
            load: () => fetchExtremes(hass, entity, Temporal.Now.instant().subtract({ hours })),
          }
        : undefined,
    );
    this.requestUpdate();
  }

  private loadGraph(g: NonNullable<Resolved["graph"]>): Promise<Sample[]> {
    const step = Temporal.Duration.from({
      minutes: Math.round((g.hours * 60) / bucketCount(g.hours)),
    });
    const start = Temporal.Now.instant().subtract({ hours: g.hours });
    return fetchSamples(this._hass!, g.entity, start, step);
  }

  private color(hass: HomeAssistant, r: Reading): CssColor {
    const v = readNumber(hass, r.entity);
    if (v === null) return DISABLED;
    const step = stepAt(r.steps, v);
    return (step && stepColor(step)) ?? ICON;
  }

  private name(hass: HomeAssistant, r: Reading): string {
    return entityName(hass, r.entity, r.name) ?? r.entity;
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
      <button class="header interactive" @click=${() => moreInfo(this, spot.entity)}>
        <div class="info">
          <div class="name">${r.name}</div>
          <div class="value">${this.renderState(hass, formatEntity(hass, spot.entity))}</div>
          ${this.renderTrend(hass, spot.entity)} ${this.renderExtremes(hass, spot.entity)}
        </div>
        <ha-state-icon
          class="icon"
          style="color: ${this.color(hass, spot)}"
          .stateObj=${hass.states[spot.entity]}
          .icon=${spot.icon}
        ></ha-state-icon>
      </button>
    `;
  }

  private renderTrend(hass: HomeAssistant, entity: string) {
    const period = this.config?.trend;
    const recent = this.recent.value;
    if (!period || !recent) return nothing;
    const current = readNumber(hass, entity);
    const past = pastValue(recent, period);
    return trend(hass, { entity, current, past, period, scale: defaultScale(hass, entity) });
  }

  // The current value can be past the loaded extremes.
  private renderExtremes(hass: HomeAssistant, entity: string) {
    const loaded = this.range.value;
    if (!loaded) return nothing;
    const value = readNumber(hass, entity);
    const live: Sample[] = value === null ? [] : [[toEpochMs(Temporal.Now.instant()), value]];
    const all = extremesOf([loaded.min, ...live], [loaded.max, ...live]);
    return all ? extremes(hass, entity, all) : nothing;
  }

  private renderGraph(hass: HomeAssistant, g: NonNullable<Resolved["graph"]>) {
    const now = Temporal.Now.instant();
    const to = toEpochMs(now);
    const from = toEpochMs(now.subtract({ hours: g.hours }));
    const current = readNumber(hass, g.entity);
    const samples = this.history.value;
    const live: Sample[] =
      current === null || !samples ? (samples ?? []) : [...samples, [to, current]];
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
              <button
                class="reading interactive"
                title=${name}
                @click=${() => moreInfo(this, r.entity)}
              >
                <ha-state-icon
                  style="color: ${this.color(hass, r)}"
                  .stateObj=${hass.states[r.entity]}
                  .icon=${r.icon}
                ></ha-state-icon>
                <span class="visually-hidden">${name}</span>
                <div class="state">${this.renderState(hass, formatEntity(hass, r.entity))}</div>
              </button>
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
    visuallyHiddenStyles,
    interactiveStyles,
    headerStyles,
    levelStyles,
    trendStyles,
    extremesStyles,
    css`
      :host {
        display: block;
        --vitrine-spot-icon: var(--state-icon-color);
      }
      ha-card {
        height: 100%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .header {
        box-sizing: border-box;
        width: 100%;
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
      .value {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        column-gap: 4px;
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
      }
      .reading ha-state-icon {
        --mdc-icon-size: 24px;
      }
      .state {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        column-gap: 0.25em;
        font-size: var(--ha-font-size-m);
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
    `,
  ];
}
