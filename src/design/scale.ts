export interface Unit {
  readonly unit: string;
  // How many of the scale's first unit one of this unit is.
  readonly factor: number;
}

// Values are given in the first unit, and `units` go from small to large. The first unit shows `decimals`
// decimals. A larger unit takes over once the value needs more than `digits` digits before the decimal point,
// and then shows `digits` digits in total.
export interface Scale {
  readonly units: readonly [Unit, ...Unit[]];
  readonly decimals: number;
  readonly digits: number;
}

export const POWER: Scale = {
  units: [
    { unit: "W", factor: 1 },
    { unit: "kW", factor: 1_000 },
    { unit: "MW", factor: 1_000_000 },
  ],
  decimals: 0,
  digits: 3,
};

export const PERCENT: Scale = { units: [{ unit: "%", factor: 1 }], decimals: 0, digits: 3 };
