import { cardConfig, optional, string } from "~/schema";

export const parseConfig = cardConfig({
  entity: string(),
  name: optional(string()),
});

export type CameraConfig = ReturnType<typeof parseConfig>;
