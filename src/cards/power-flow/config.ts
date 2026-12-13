import { ENERGY_ROLES } from "~/design/energy";
import {
  type Infer,
  cardConfig,
  color,
  list,
  mapping,
  number,
  oneOf,
  optional,
  record,
  string,
} from "~/schema";
import { LINE_STYLES } from "./layout";

export const LABEL_KEYS = [
  "grid",
  "battery",
  "house",
  "other",
  "autarky",
  "production",
  "consumption",
  "unavailable",
] as const;

export type LabelKey = (typeof LABEL_KEYS)[number];

const producer = mapping({
  entity: string(),
  name: optional(string()),
  icon: optional(string()),
  color: optional(color()),
});

export type ProducerConfig = Infer<typeof producer>;

// Unset sensors come from the energy dashboard.
export const parseConfig = cardConfig({
  producers: optional(list(producer, { pending: "entity" })),
  grid: optional(string()),
  battery: optional(string()),
  battery_soc: optional(string()),
  house: optional(string()),
  autarky: optional(string()),
  max_consumers: optional(number({ min: 0, integer: true })),
  threshold: optional(number({ min: 0 })),
  colors: optional(record(ENERGY_ROLES, color())),
  lines: optional(oneOf(LINE_STYLES)),
  labels: optional(record(LABEL_KEYS, string())),
});

export type PowerFlowConfig = ReturnType<typeof parseConfig>;
