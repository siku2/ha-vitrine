import { formatNumber } from "../src/ha/format";
import type { HassEntity, HomeAssistant, ValuePart } from "../src/ha/hass";
import { spaceBeforePercent } from "../src/ha/locale";

type Hass = Omit<HomeAssistant, "formatEntityStateToParts">;

const decimals = (state: string): number => state.split(".")[1]?.length ?? 0;

// A simple stand-in for HA's formatter.
export const withFormatter = (hass: Hass): HomeAssistant => ({
  ...hass,
  formatEntityStateToParts: (st: HassEntity): ValuePart[] => {
    const precision = hass.entities[st.entity_id]?.display_precision ?? decimals(st.state);
    const value = formatNumber(hass as HomeAssistant, parseFloat(st.state), {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    });
    const unit = st.attributes.unit_of_measurement ?? "";
    if (!unit) return [{ type: "value", value }];
    const space = unit === "%" ? spaceBeforePercent(hass as HomeAssistant) : unit !== "°";
    return [
      { type: "value", value },
      ...(space ? [{ type: "literal" as const, value: " " }] : []),
      { type: "unit", value: unit },
    ];
  },
});
