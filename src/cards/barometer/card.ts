import { LitElement, css, html, nothing } from "lit";
import { Loader } from "~/components/loader";
import { missingValue, quantity } from "~/components/quantity";
import { loadTrend, pastValue, trend, trendStyles } from "~/components/trend";
import { warning, warningStyles } from "~/components/warning";
import { levelStyles, sortSteps } from "~/design/level";
import { PRESSURE_TENDENCY, type PressureUnit } from "~/design/pressure";
import { tokens } from "~/design/tokens";
import { type Converter, PRESSURE } from "~/design/units";
import { moreInfo } from "~/ha/actions";
import { readNumber } from "~/ha/entity";
import { formatEntity } from "~/ha/format";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import type { Sample } from "~/ha/history";
import { localize as t } from "~/i18n";
import { type BarometerConfig, parseConfig } from "./config";
import { barometerForm } from "./form";
import { GAUGE_H, GAUGE_W, type Scale, gauge, gaugeStyles, niceScale, niceStep } from "./gauge";
import { stubConfig } from "./stub";

const REFRESH = Temporal.Duration.from({ minutes: 5 });
// In hPa. Covers almost all pressures at sea level.
const DEFAULT_RANGE = [950, 1050] as const;

const decimalsOf = (n: number): number => (String(n).split(".")[1] ?? "").length;

export class BarometerCard extends LitElement {
  private config?: BarometerConfig;
  private _hass?: HomeAssistant;
  private recent = new Loader<Sample[]>(this, REFRESH);

  static getConfigForm(): ConfigForm {
    return barometerForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<BarometerConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    this.sync();
  }

  getCardSize(): number {
    return 4;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    const id = this.config?.entity;
    const changed =
      !old ||
      old.locale !== hass.locale ||
      old.themes !== hass.themes ||
      (id !== undefined && old.states[id] !== hass.states[id]);
    if (changed) this.sync();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private sync(): void {
    const c = this.config;
    const hass = this._hass;
    if (!c || !hass) return;
    this.recent.set({
      key: c.entity,
      load: () => loadTrend(hass, c.entity, PRESSURE_TENDENCY.period),
    });
    this.requestUpdate();
  }

  // The default ends need a pressure unit that HA knows. Null without one.
  private scale(pressure: Converter<PressureUnit> | null, c: BarometerConfig): Scale | null {
    const [lo, hi] = DEFAULT_RANGE.map((v) => pressure?.from(v, "hPa"));
    const min = c.min ?? lo;
    const max = c.max ?? hi;
    if (min === undefined || max === undefined) return null;
    if (c.min === undefined && c.max === undefined) return niceScale(min, max);
    return { min, max, step: niceStep(max - min) };
  }

  private renderGauge(hass: HomeAssistant, c: BarometerConfig, past: number | null) {
    const stateObj = hass.states[c.entity];
    if (!stateObj) return warning(t("entity.missing", { entity: c.entity }));
    const unit = stateObj.attributes.unit_of_measurement;
    const scale = this.scale(PRESSURE.has(unit) ? PRESSURE.converter(unit) : null, c);
    if (!scale) {
      const problem = unit ? t("unit.unsupported", { unit }) : t("unit.missing");
      return warning(`${problem} ${t("unit.set_range")}`);
    }
    const format = new Intl.NumberFormat(hass.locale.language, {
      maximumFractionDigits: decimalsOf(scale.step),
      useGrouping: false,
    });
    return html`<svg viewBox="0 0 ${GAUGE_W} ${GAUGE_H}" aria-hidden="true">
      ${gauge({
        scale,
        steps: sortSteps(c.thresholds ?? []),
        value: readNumber(hass, c.entity),
        past,
        format: (v) => format.format(v),
      })}
    </svg>`;
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c) return nothing;
    const current = readNumber(hass, c.entity);
    const recent = this.recent.value;
    const past = recent ? pastValue(recent, PRESSURE_TENDENCY.period) : null;
    const value = formatEntity(hass, c.entity);
    return html`<ha-card>
      <button @click=${() => moreInfo(this, c.entity)}>
        <div class="name">
          ${c.name ?? hass.states[c.entity]?.attributes.friendly_name ?? c.entity}
        </div>
        ${this.renderGauge(hass, c, past)}
        <div class="value">${value ? quantity(value) : missingValue(hass)}</div>
        ${trend(hass, {
          entity: c.entity,
          current,
          past,
          period: PRESSURE_TENDENCY.period,
          scale: PRESSURE_TENDENCY,
        })}
      </button>
    </ha-card>`;
  }

  static styles = [
    tokens,
    levelStyles,
    gaugeStyles,
    trendStyles,
    warningStyles,
    css`
      :host {
        display: block;
      }
      ha-card {
        height: 100%;
        overflow: hidden;
      }
      button {
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: var(--vitrine-spacing);
        font: inherit;
        color: inherit;
        background: none;
        border: none;
        border-radius: var(--vitrine-radius);
        cursor: pointer;
        outline: none;
      }
      button:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .name {
        align-self: stretch;
        text-align: start;
        font-size: 16px;
        line-height: 24px;
        font-weight: var(--vitrine-weight-medium);
        color: var(--vitrine-text-secondary);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .warning {
        align-self: stretch;
        margin: 8px 0;
      }
      svg {
        width: 100%;
        max-width: 260px;
        margin-top: 4px;
      }
      .value {
        margin-top: -4px;
        font-size: 28px;
        line-height: 36px;
        color: var(--vitrine-text);
      }
      .value .unit {
        font-size: 18px;
        color: var(--vitrine-text-secondary);
      }
    `,
  ];
}
