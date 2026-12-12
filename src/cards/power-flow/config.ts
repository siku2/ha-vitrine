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
  battery_level: optional(string()),
  house: optional(string()),
  autarky: optional(string()),
  max_consumers: optional(number({ min: 0, integer: true })),
  // Devices and flows below this power, in W, are left out.
  min_power: optional(number({ min: 0 })),
  colors: optional(record(ENERGY_ROLES, color())),
  lines: optional(oneOf(LINE_STYLES)),
});

export type PowerFlowConfig = ReturnType<typeof parseConfig>;
