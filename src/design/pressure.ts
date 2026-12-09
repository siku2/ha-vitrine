import { tendencyScale } from "./tendency";
import { PRESSURE, type UnitOf } from "./units";

export type PressureUnit = UnitOf<typeof PRESSURE>;

// The pressure tendency that weather services report, with the Met Office's limits in hPa over 3 hours.
// A quick fall often comes before a storm.
export const PRESSURE_TENDENCY = tendencyScale({
  units: PRESSURE,
  unit: "hPa",
  period: "3h",
  limits: [0.1, 1.6, 3.6, 6.1],
  alarming: ["falling_quickly", "falling_very_quickly"],
});
