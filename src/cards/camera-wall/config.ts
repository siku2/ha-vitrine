import { SIDES } from "~/design/crop";
import {
  type Infer,
  cardConfig,
  color,
  list,
  mapping,
  number,
  optional,
  record,
  string,
} from "~/schema";

const camera = mapping({
  entity: string(),
  name: optional(string()),
  color: optional(color()),
  icon: optional(string()),
  crop: optional(record(SIDES, number({ min: 0, max: 90 }))),
});

export type CameraItem = Infer<typeof camera>;

export const parseConfig = cardConfig({ cameras: list(camera, { pending: "entity" }) });

export type CameraWallConfig = ReturnType<typeof parseConfig>;
