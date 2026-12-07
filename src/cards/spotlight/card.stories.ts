import preview from "../../../.storybook/preview";
import { airHass } from "../../../.storybook/air-mock";
import "../../index";
import type { SpotlightConfig } from "./config";

type Card = HTMLElement & { hass?: unknown; setConfig(config: SpotlightConfig): void };

const meta = preview.meta({
  title: "Cards/Spotlight",
  args: {
    config: { device: "stubli" } as Omit<SpotlightConfig, "type">,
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

export const FewReadings = meta.story({ args: { config: { device: "gang_eg" } } });

export const Reference = meta.story({
  args: {
    config: {
      name: "Keller",
      entity: "sensor.keller_radon_1_day_average",
      thresholds: [
        { value: 0, level: "ok" },
        { value: 150, level: "warn" },
        { value: 300, level: "bad" },
      ],
      graph: { reference: "sensor.keller_radon_longterm_average" },
      entities: ["sensor.keller_temperature", "sensor.keller_humidity"],
    },
  },
});

export const OtherGraph = meta.story({
  args: {
    config: {
      device: "wintergarten",
      entity: "sensor.weather_pressure",
      name: "Wintergarten",
      entities: ["sensor.wintergarten_temperature", "sensor.wintergarten_humidity", "sensor.wintergarten_vocs"],
    },
  },
});

export const NoGraph = meta.story({ args: { config: { device: "wintergarten", show_graph: false } } });

export const NoThresholds = meta.story({
  args: { config: { entity: "sensor.stubli_temperature", graph: { hours_to_show: 168 } } },
});

export const CustomColors = meta.story({
  args: {
    config: {
      device: "stubli",
      thresholds: [
        { value: 0, color: "#009688" },
        { value: 150, color: "#ff5722" },
      ],
    },
  },
});

export const Unavailable = meta.story({ args: { unavailable: "sensor.stubli_carbon_dioxide" } });
