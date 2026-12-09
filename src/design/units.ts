// HA's unit classes with each unit's size per base unit, from `homeassistant/util/unit_conversion.py`.
// Beaufort isn't a factor of m/s, so it is left out like any other unknown unit.
const CLASSES = {
  pressure: {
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
  },
  speed: {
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
  },
  power: {
    W: 1,
    mW: 1000,
    kW: 0.001,
    MW: 1e-6,
    GW: 1e-9,
    TW: 1e-12,
    "BTU/h": 3.4121416351330756,
  },
} as const satisfies Record<string, Record<string, number>>;

export type UnitClass = keyof typeof CLASSES;

export type UnitOf<C extends UnitClass> = keyof (typeof CLASSES)[C] & string;

const FACTORS: { readonly [C in UnitClass]: Readonly<Record<UnitOf<C>, number>> } = CLASSES;

export const isUnitOf = <C extends UnitClass>(c: C, unit: string | undefined): unit is UnitOf<C> =>
  unit !== undefined && Object.hasOwn(FACTORS[c], unit);

// The class of a unit, for HA's statistics API. Null for units that no class knows.
export const unitClassOf = (unit: string | undefined): UnitClass | null =>
  (Object.keys(CLASSES) as UnitClass[]).find((c) => isUnitOf(c, unit)) ?? null;

// Converts between a sensor's unit and the units of a class.
export interface Converter<C extends UnitClass> {
  readonly unit: UnitOf<C>;
  // A value in the sensor's unit, in `to`.
  to(value: number, to: UnitOf<C>): number;
  // A value in `from`, in the sensor's unit.
  from(value: number, from: UnitOf<C>): number;
}

// Null when the class doesn't know `unit`. Callers must handle that case.
export const converter = <C extends UnitClass>(
  c: C,
  unit: string | undefined,
): Converter<C> | null => {
  if (!isUnitOf(c, unit)) return null;
  const f = FACTORS[c];
  return {
    unit,
    to: (value, to) => (value / f[unit]) * f[to],
    from: (value, from) => (value / f[from]) * f[unit],
  };
};
