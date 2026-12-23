import { cardConfig, optional, string } from "~/schema";

const parse = cardConfig({
  entity: string(),
  name: optional(string()),
});

export type CameraConfig = ReturnType<typeof parse>;

export const parseConfig = (config: unknown): CameraConfig => parse(config);
