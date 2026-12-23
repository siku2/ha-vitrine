import { type Crop, SIDES } from "~/design/crop";
import { type Schema, number, record } from "~/schema";

const sides = record(SIDES, number({ min: 0, max: 90 }));

// The sliders in the form leave a 0 behind. A crop of only those is none.
export const crop = (): Schema<Crop | undefined> => ({
  check: (value, option) => {
    const checked = sides.check(value, option);
    return SIDES.some((side) => checked[side]) ? checked : undefined;
  },
});

export const CROP_SELECTOR = {
  number: { min: 0, max: 90, mode: "slider", unit_of_measurement: "%" },
};
