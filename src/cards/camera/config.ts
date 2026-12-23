import { crop } from "~/components/camera/crop-config";
import { cardConfig, optional, string } from "~/schema";

export const parseConfig = cardConfig({
  entity: string(),
  name: optional(string()),
  crop: optional(crop()),
});

export type CameraConfig = ReturnType<typeof parseConfig>;
