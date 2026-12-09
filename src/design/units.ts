// Converts between a sensor's unit and the other units of its class.
export interface Converter<U extends string> {
  readonly unit: U;
  // A value in the sensor's unit, in `to`.
  to(value: number, to: U): number;
  // A value in `from`, in the sensor's unit.
  from(value: number, from: U): number;
}

// One of HA's unit classes, with each unit's size per base unit.
export class UnitClass<U extends string> {
  constructor(
    // The name in HA's statistics API.
    readonly name: string,
    private readonly factors: Readonly<Record<U, number>>,
  ) {}

  has(unit: string | undefined): unit is U {
    return unit !== undefined && Object.hasOwn(this.factors, unit);
  }

  // Null when the class doesn't know `unit`. Callers must handle that case.
  converter(unit: string | undefined): Converter<U> | null {
    if (!this.has(unit)) return null;
    const f = this.factors;
    return {
      unit,
      to: (value, to) => (value / f[unit]) * f[to],
      from: (value, from) => (value / f[from]) * f[unit],
    };
  }
}

export type UnitOf<C> = C extends UnitClass<infer U> ? U : never;

// The factors are from `homeassistant/util/unit_conversion.py`.
export const PRESSURE = new UnitClass("pressure", {
  Pa: 1,
  mPa: 1000,
  hPa: 0.01,
  kPa: 0.001,
  bar: 1e-5,
  cbar: 0.001,
  mbar: 0.01,
  inHg: 0.00029529983301010095,
  "inH₂O": 0.0040146307866177,
  psi: 0.00014503774389728312,
  mmHg: 0.007500615758456563,
  atm: 9.869232667160129e-6,
});

// Beaufort isn't a factor of m/s, so it is left out like any other unknown unit.
export const SPEED = new UnitClass("speed", {
  "m/s": 1,
  "in/d": 3401574.8031496066,
  "in/h": 141732.28346456692,
  "mm/d": 86400000,
  "mm/h": 3600000,
  "ft/s": 3.280839895013124,
  "in/s": 39.37007874015748,
  "km/h": 3.6,
  kn: 1.9438444924406046,
  "m/min": 60,
  "mm/s": 1000,
  mph: 2.2369362920544025,
});

export const POWER = new UnitClass("power", {
  W: 1,
  mW: 1000,
  kW: 0.001,
  MW: 1e-6,
  GW: 1e-9,
  TW: 1e-12,
  "BTU/h": 3.4121416351330756,
});

const CLASSES = [PRESSURE, SPEED, POWER];

// The class that knows `unit`, or null.
export const unitClassOf = (unit: string | undefined) => CLASSES.find((c) => c.has(unit)) ?? null;
