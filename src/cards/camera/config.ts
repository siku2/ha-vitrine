import { SIDES } from "~/design/crop";
import { cardConfig, number, optional, record, string } from "~/schema";

const parse = cardConfig({
  entity: string(),
  name: optional(string()),
  crop: optional(record(SIDES, number({ min: 0, max: 90 }))),
});

export type CameraConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): CameraConfig => {
  const { crop, ...rest } = parse(config);
  // The sliders in the form leave a 0 behind.
  return crop && SIDES.some((side) => crop[side]) ? { ...rest, crop } : rest;
};
