import type { HassEntity } from "home-assistant-js-websocket";
import type { HaStringKey } from "./strings";

export type { HassEntity };

export interface ValuePart {
  type: "value" | "literal" | "unit";
  value: string;
}

// The part of the frontend's `hass` object that the cards use.
export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  locale: { language: string };
  localize(key: HaStringKey): string;
  formatEntityStateToParts(stateObj: HassEntity, state?: string): ValuePart[];
  themes?: unknown;
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
}
