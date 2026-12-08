/// <reference types="vite/client" />
import { haFrontend } from "~/ha/fixtures";
import { type Wind, windHistory, windNow } from "./simulation";
import type { HassEntity, HomeAssistant } from "~/ha/hass";
import type { Period } from "~/design/period";
import { PLACEHOLDER_HOUSE } from "./placeholder";

// A picture in the git-ignored scratch folder replaces the placeholder on a developer's machine.
const local = Object.values(
  import.meta.glob<string>("/scratch/house.{png,jpg,webp}", { eager: true, query: "?url", import: "default" }),
)[0];

const IDS = { direction: "sensor.wind_bearing", speed: "sensor.wind_speed", gust: "sensor.wind_gust" };

const state = (id: string, value: number, unit?: string): HassEntity => ({
  entity_id: id,
  state: value.toFixed(1),
  attributes: unit ? { unit_of_measurement: unit } : {},
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

export const windHass = (wind: Wind, language: string): HomeAssistant => {
  const now = windNow(wind);
  return {
    ...haFrontend(language),
    entities: {},
    devices: {},
    states: {
      [IDS.direction]: state(IDS.direction, now.direction, "°"),
      [IDS.speed]: state(IDS.speed, now.speed, "km/h"),
      [IDS.gust]: state(IDS.gust, now.gust, "km/h"),
    },
    callWS: async <T>(msg: { type: string; [key: string]: unknown }) => {
      if (msg.type !== "history/history_during_period") return {} as T;
      return windHistory(wind, IDS, msg.start_time as string, msg.end_time as string) as T;
    },
  };
};

export const HOUSE_IMAGE = local ?? PLACEHOLDER_HOUSE;

// The config as a user writes it, before parsing.
export const windConfig = (more: { image?: string; periods?: Period[]; color?: string } = {}) => ({
  type: "custom:vitrine-wind-card",
  ...IDS,
  image: HOUSE_IMAGE,
  ...more,
});

