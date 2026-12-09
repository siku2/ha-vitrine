import type { Period } from "./period";
import type { TendencyLimits } from "./tendency";
import { type Converter, PRESSURE, type UnitOf } from "./units";

// Decimals that show a change of 0.1 hPa.
export type PressureUnit = UnitOf<typeof PRESSURE>;

export const changeDecimals = (pressure: Converter<PressureUnit>): number =>
  Math.max(0, Math.ceil(-Math.log10(pressure.from(0.1, "hPa")) - 1e-9));

// The period that weather services use for the pressure tendency.
export const TENDENCY_PERIOD: Period = "3h";

// In hPa per tendency period, as in shipping forecasts.
export const TENDENCY_LIMITS: TendencyLimits = [0.1, 1.6, 3.6, 6.1];
