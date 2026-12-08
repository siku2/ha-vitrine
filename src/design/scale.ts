export interface Unit {
  readonly unit: string;
  // Size in the scale's first unit, like 1000 for kW in a scale that starts at W.
  readonly factor: number;
}

// The units of a quantity, from small to large. A value uses the smallest unit that needs at most `digits`
// digits before the decimal point. The first unit shows `decimals` decimals. Larger units show `digits` digits.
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
