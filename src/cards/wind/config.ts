import { BEAUFORT_FORCES } from "~/design/wind";
import { cardConfig, color, number, oneOf, optional, period, set, string } from "~/schema";

const parse = cardConfig({
  title: optional(string()),
  direction: string(),
  speed: string(),
  gust: optional(string()),
  image: optional(string()),
  // Degrees the image is turned clockwise from north up.
  image_rotation: optional(number()),
  periods: optional(set(period())),
  // The Beaufort forces where the speed bands start. Below the first one is calm.
  bands: optional(set(oneOf(BEAUFORT_FORCES.slice(1)))),
  color: optional(color()),
});

export type WindConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): WindConfig => parse(config);
