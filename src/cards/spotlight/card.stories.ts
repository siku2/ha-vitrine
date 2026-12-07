import preview from "../../../.storybook/preview";
import { airHass } from "../../../.storybook/air-mock";
import "../../index";
import type { SpotlightConfig } from "./config";

type Card = HTMLElement & { hass?: unknown; setConfig(config: SpotlightConfig): void };

const meta = preview.meta({
  title: "Cards/Spotlight",
  args: {
    config: { device: "living_room" } as Omit<SpotlightConfig, "type">,
    unavailable: "",
  },
  argTypes: {
    config: { description: "Card config without `type`" },
    unavailable: { control: "text", description: "Entity ID to show as unavailable" },
  },
  render: (args, { globals }) => {
    const card = document.createElement("vitrine-spotlight-card") as Card;
    card.setConfig({ type: "custom:vitrine-spotlight-card", ...args.config });
    card.hass = airHass({ language: String(globals.language ?? "en"), unavailable: args.unavailable || undefined });
    return card;
  },
});

export const Device = meta.story({});

export const FewReadings = meta.story({ args: { config: { device: "hallway" } } });

export const Reference = meta.story({
  args: {
    config: {
      name: "Workshop",
      entity: "sensor.workshop_radon_1_day_average",
      thresholds: [
        { value: 0, level: "ok" },
        { value: 120, level: "warn" },
        { value: 250, level: "bad" },
      ],
      graph: { reference: "sensor.workshop_radon_longterm_average" },
      entities: ["sensor.workshop_temperature", "sensor.workshop_humidity"],
    },
  },
});

export const OtherGraph = meta.story({
  args: {
    config: {
      device: "greenhouse",
      entity: "sensor.weather_pressure",
      name: "Greenhouse",
      entities: ["sensor.greenhouse_temperature", "sensor.greenhouse_humidity", "sensor.greenhouse_vocs"],
    },
  },
});

export const NoGraph = meta.story({ args: { config: { device: "greenhouse", show_graph: false } } });

export const NoThresholds = meta.story({
  args: { config: { entity: "sensor.living_room_temperature", graph: { hours_to_show: 168 } } },
});

export const CustomColors = meta.story({
  args: {
    config: {
      device: "living_room",
      thresholds: [
        { value: 0, color: "#009688" },
        { value: 150, color: "#ff5722" },
      ],
    },
  },
});

export const Unavailable = meta.story({ args: { unavailable: "sensor.living_room_carbon_dioxide" } });
