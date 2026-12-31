import { css, html, nothing } from "lit";
import { quantity } from "~/components/quantity";
import { stateDecimals } from "~/components/trend";
import { formatEntity } from "~/ha/format";
import type { HomeAssistant } from "~/ha/hass";
import type { Extremes, Sample } from "~/ha/history";
import { formatWhen } from "~/ha/time";
import { localize as t } from "~/i18n";

// The entity's lowest and highest value, with the time of each.
export const extremes = (hass: HomeAssistant, entity: string, { min, max }: Extremes) => {
  // Statistics have more decimals than the state.
  const decimals = stateDecimals(hass.states[entity]?.state);
  const item = (label: string, [time, value]: Sample) => {
    const text = formatEntity(hass, entity, Number(value.toFixed(decimals)));
    if (!text) return nothing;
    const at = formatWhen(hass, Temporal.Instant.fromEpochMilliseconds(time));
    return html`<span>${label} <b>${quantity(text)}</b> ${at}</span>`;
  };
  return html`<div class="extremes">
    ${item(t("extremes.min"), min)} ${item(t("extremes.max"), max)}
  </div>`;
};

export const extremesStyles = css`
  .extremes {
    display: flex;
    flex-wrap: wrap;
    column-gap: 16px;
    font-size: var(--ha-font-size-s);
    line-height: 18px;
    color: var(--vitrine-text-secondary);
  }
  .extremes span {
    white-space: nowrap;
  }
  .extremes b {
    font-weight: var(--ha-font-weight-medium);
    color: var(--vitrine-text);
  }
`;
