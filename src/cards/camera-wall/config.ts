import { crop } from "~/components/camera/crop-config";
import { type Infer, cardConfig, color, list, mapping, optional, string } from "~/schema";

const camera = mapping({
  entity: string(),
  name: optional(string()),
  color: optional(color()),
  icon: optional(string()),
  crop: optional(crop()),
});

export type CameraItem = Infer<typeof camera>;

export const parseConfig = cardConfig({ cameras: list(camera, { pending: "entity" }) });

export type CameraWallConfig = ReturnType<typeof parseConfig>;
