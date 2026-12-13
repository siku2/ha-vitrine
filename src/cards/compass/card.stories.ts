import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { HomeAssistant } from "~/ha/hass";
import type { Period } from "~/design/period";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import {
  WEATHER,
  WIND,
  type Weather,
  type Wind,
  compassConfig,
  compassHass,
  todayAt,
} from "./fixtures";

type Card = HTMLElement & { hass?: HomeAssistant; setConfig(c: unknown): void };

const args = {
  hour: 16,
  weather: "none" as Weather | "none",
  wind: "breezy" as Wind | "none",
  image: true,
  direction: false,
  periods: "1h,24h",
  color: "",
  greyscale: 50,
  header: "first" as "first" | "wind" | "sun" | "direction" | "none",
  footer: "default" as keyof typeof FOOTERS,
};

const FOOTERS = {
  default: undefined,
  picked: [
    "wind.speed",
    "sun.sunset",
    { entity: "sensor.garden_pressure" },
    { entity: "sensor.garden_rain_rate", name: "Rain" },
  ],
  none: "none",
};

type Story = StoryObj<typeof args>;

export default {
  title: "Cards/Compass",
  args,
  argTypes: {
    hour: {
      control: { type: "range", min: 0, max: 24, step: 0.25 },
      description: "Time of day today, in the story's time zone",
    },
    weather: { control: "select", options: ["none", ...WEATHER] },
    wind: { control: "inline-radio", options: ["none", ...WIND] },
    image: { description: "Show the house below the compass" },
    direction: { description: "Add a direction layer with an invented camera" },
    periods: { control: "inline-radio", options: ["1h,24h", "24h", "1h,24h,7d", "3h,12h,3d"] },
    color: {
      control: "inline-radio",
      options: ["", "white", "black", "amber", "deep-orange", "cyan"],
      description: "Petal color. Empty uses blue.",
    },
    header: { control: "inline-radio", options: ["first", "wind", "sun", "direction", "none"] },
    footer: { control: "inline-radio", options: Object.keys(FOOTERS) },
    greyscale: {
      control: { type: "range", min: 0, max: 100, step: 5 },
      description: "How much of the photo's color is removed, in percent",
    },
  },
  render: (args, { globals }) => {
    const card = document.createElement("vitrine-compass-card") as Card;
    card.setConfig(
      compassConfig({
        wind: args.wind !== "none",
        weather: args.weather !== "none",
        image: args.image,
        direction: args.direction,
        periods: args.periods.split(",") as Period[],
        ...(args.color ? { color: args.color } : {}),
        ...(args.header === "first" ? {} : { header: args.header }),
        ...(FOOTERS[args.footer] ? { footer: FOOTERS[args.footer] } : {}),
      }),
    );
    card.style.setProperty("--vitrine-compass-image-filter", `grayscale(${args.greyscale}%)`);
    card.hass = compassHass({
      language: String(globals.language ?? "en"),
      wind: args.wind === "none" ? "calm" : args.wind,
      at: todayAt(args.hour),
      ...(args.weather === "none" ? {} : { weather: args.weather }),
    });
    return card;
  },
} satisfies Meta<typeof args>;

export const WindAndSun: Story = {};

export const Cloudy: Story = { args: { weather: "cloudy" } };

export const SunOnly: Story = { args: { wind: "none", hour: 10 } };

export const Night: Story = { args: { hour: 23 } };

export const PickedFooter: Story = { args: { header: "sun", footer: "picked" } };

export const CompassOnly: Story = { args: { header: "none", footer: "none" } };

export const Direction: Story = { args: { wind: "none", direction: true, header: "direction" } };

export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (_args, { globals }) => {
    const card = document.createElement("vitrine-compass-card") as Card;
    const hass = compassHass({
      language: String(globals.language ?? "en"),
      wind: "breezy",
      at: todayAt(16),
    });
    const editor = cardEditor({
      card,
      hass,
      width: Number(globals.width),
      config: compassConfig({ image: false }),
    });
    card.hass = hass;
    return editor;
  },
};
