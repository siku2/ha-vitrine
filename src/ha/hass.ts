import type { HassEntity } from "home-assistant-js-websocket";

export type { HassEntity };

export interface EntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
  entity_category?: string | null;
  hidden?: boolean;
  display_precision?: number;
}

export interface DeviceRegistryEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
}

export interface ValuePart {
  type: "value" | "literal" | "unit";
  value: string;
}

// The part of the frontend's `hass` object that the cards use.
export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  entities?: Record<string, EntityRegistryEntry | undefined>;
  devices?: Record<string, DeviceRegistryEntry | undefined>;
  language: string;
  locale?: { language: string; number_format?: string };
  themes?: unknown;
  // Missing in older HA versions.
  formatEntityStateToParts?(stateObj: HassEntity): ValuePart[];
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
}
