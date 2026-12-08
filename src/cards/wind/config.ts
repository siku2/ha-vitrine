import { PERIODS } from "~/design/period";
import { cardConfig, list, number, oneOf, optional, positive, set, string } from "~/ha/schema";

const parse = cardConfig({
  title: optional(string()),
  direction: string(),
  speed: string(),
  gust: optional(string()),
  image: optional(string()),
  // Degrees the image is turned clockwise from north up.
  image_rotation: optional(number()),
  periods: optional(set(oneOf(PERIODS))),
  // Upper limits of the speed bands in the speed sensor's unit. Defaults to Beaufort 0, 2 and 4.
  bands: optional(list(positive())),
  color: optional(string()),
});

export type WindConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): WindConfig => parse(config);
