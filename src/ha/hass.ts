import type { HassEntityState } from "home-assistant-js-websocket";
import type { HaStringKey } from "./strings";

export type { HassEntityState };

export interface EntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
  entity_category?: string | null;
  hidden?: boolean;
  translation_key?: string;
}

export interface DeviceRegistryEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  entry_type?: "service" | null;
}

// A part of a composed name, like the entity's device. From HA's `entity_name_config.ts`.
export type EntityNameItem =
  | { type: "floor" | "area" | "parent_device" | "device" | "entity" }
  | { type: "text"; text: string };

export interface ValuePart {
  type: "value" | "literal" | "unit";
  value: string;
}

// The part of the frontend's `hass` object that the cards use.
export interface HomeAssistant {
  states: Record<string, HassEntityState | undefined>;
  entities: Record<string, EntityRegistryEntry | undefined>;
  devices: Record<string, DeviceRegistryEntry | undefined>;
  locale: {
    language: string;
    time_zone: "local" | "server";
    time_format: "language" | "system" | "12" | "24";
  };
  config: { time_zone: string; latitude: number; longitude: number };
  localize(key: HaStringKey): string;
  formatEntityStateToParts(stateObj: HassEntityState, state?: string): ValuePart[];
  formatEntityState(stateObj: HassEntityState, state?: string): string;
  formatEntityName(stateObj: HassEntityState, name?: string | EntityNameItem): string;
  formatEntityAttributeValue(stateObj: HassEntityState, attribute: string, value?: unknown): string;
  themes?: unknown;
  user?: { is_admin: boolean };
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
  callApiRaw(method: "GET", path: string): Promise<Response>;
  // The full URL for a path, which differs in the apps.
  hassUrl(path?: string): string;
}
