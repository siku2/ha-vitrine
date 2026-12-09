import { css, html, nothing } from "lit";
import { quantityText } from "~/components/quantity";
import { toEpochMs } from "~/design/epoch";
import { type Period, formatPeriod, periodDuration } from "~/design/period";
import { TENDENCY_LIMITS, TENDENCY_PERIOD, changeDecimals } from "~/design/pressure";
import { type Tendency, tendency } from "~/design/tendency";
import { PRESSURE } from "~/design/units";
import { formatEntity, formatQuantity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import { type Sample, fetchSamples, valueAt } from "~/ha/history";
import { localize as t, pageLanguage } from "~/i18n";

// The finest step of HA's statistics.
const FINE = Temporal.Duration.from({ minutes: 5 });
// A bit more than the period, so a sample before its start is included.
const MARGIN = Temporal.Duration.from({ minutes: 30 });

export const loadTrend = (
  hass: HomeAssistant,
  entity: string,
  period: Period,
): Promise<Sample[]> => {
  const start = Temporal.Now.instant().subtract(periodDuration(period)).subtract(MARGIN);
  return fetchSamples(hass, entity, start, FINE);
};

// The value at the start of the period that ends now.
export const pastValue = (samples: readonly Sample[], period: Period): number | null =>
  valueAt(samples, toEpochMs(Temporal.Now.instant().subtract(periodDuration(period))));

// Steeper arrows for faster changes.
const ARROWS: Record<Tendency, string> = {
  falling_very_quickly: "mdi:arrow-down",
  falling_quickly: "mdi:arrow-down",
  falling: "mdi:arrow-bottom-right",
  falling_slowly: "mdi:arrow-bottom-right",
  steady: "mdi:arrow-right",
  rising_slowly: "mdi:arrow-top-right",
  rising: "mdi:arrow-top-right",
  rising_quickly: "mdi:arrow-up",
  rising_very_quickly: "mdi:arrow-up",
};

// A quick fall of the air pressure often comes before a storm.
const WARNINGS: ReadonlySet<Tendency> = new Set(["falling_quickly", "falling_very_quickly"]);

// As precise as the state. HA may round it further with the entity's display precision.
const stateDecimals = (state: string | undefined): number => state?.split(".")[1]?.length ?? 0;

export interface TrendOptions {
  entity: string;
  current: number | null;
  past: number | null;
  period: Period;
}

const unsupported = (unit: string | undefined) => {
  const label = unit ? t("trend.no_tendency", { unit }) : t("unit.missing");
  return html`<ha-icon
    class="unsupported"
    icon="mdi:alert-outline"
    role="img"
    aria-label=${label}
    title=${label}
  ></ha-icon>`;
};

// The change over the period. Air pressure over 3 hours also gets the tendency that weather services use.
// It needs a pressure unit that HA knows. Otherwise a warning icon says why it is missing.
export const trend = (hass: HomeAssistant, { entity, current, past, period }: TrendOptions) => {
  if (current === null || past === null) return nothing;
  const attrs = hass.states[entity]?.attributes;
  const unit = attrs?.unit_of_measurement;
  const change = current - past;
  const wantsTendency =
    attrs?.device_class === "atmospheric_pressure" && period === TENDENCY_PERIOD;
  const pressure = wantsTendency && PRESSURE.has(unit) ? PRESSURE.converter(unit) : null;
  const decimals = pressure ? changeDecimals(pressure) : stateDecimals(hass.states[entity]?.state);
  const rounded = Number(change.toFixed(decimals));
  const size = pressure
    ? formatQuantity(hass, Math.abs(change), {
        units: [{ unit: pressure.unit, factor: 1 }],
        decimals,
        digits: 9,
      })
    : formatEntity(hass, entity, Math.abs(rounded));
  if (!size) return nothing;
  const sign = rounded > 0 ? "+" : rounded < 0 ? "−" : "";
  const text = t("trend.change", {
    change: `${sign}${quantityText(size)}`,
    period: formatPeriod(period, pageLanguage()),
  });
  const state = pressure ? tendency(pressure.to(change, "hPa"), TENDENCY_LIMITS) : undefined;
  const direction = rounded > 0 ? "rising" : rounded < 0 ? "falling" : "steady";
  const icon = ARROWS[state ?? direction];
  return html`<div class="trend ${state && WARNINGS.has(state) ? "alarming" : ""}">
    <ha-icon .icon=${icon}></ha-icon>
    <span>${state ? `${t(`tendency.${state}`)} · ${text}` : text}</span>
    ${wantsTendency && !pressure ? unsupported(unit) : nothing}
  </div>`;
};

export const trendStyles = css`
  .trend {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    line-height: 20px;
    color: var(--vitrine-text-secondary);
  }
  .trend ha-icon {
    flex: none;
    display: flex;
    --mdc-icon-size: 18px;
  }
  .trend .unsupported,
  .trend.alarming ha-icon {
    color: var(--vitrine-level-warn);
  }
`;
