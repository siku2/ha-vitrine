import { cardConfig, expect, list, string } from "~/schema";

const parse = cardConfig({
  entities: list(string()),
});

export type CameraConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): CameraConfig => {
  const c = parse(config);
  expect(c.entities.length > 0, "config.required", { option: "entities" });
  return c;
};
