import type { HassEntity } from "home-assistant-js-websocket";

export type { HassEntity };

// The part of the frontend's `hass` object that the cards use.
export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  language: string;
  locale?: { language: string; number_format?: string };
  themes?: unknown;
  callWS<T>(message: { type: string; [key: string]: unknown }): Promise<T>;
}
