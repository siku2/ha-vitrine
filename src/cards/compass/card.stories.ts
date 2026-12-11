import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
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
  },
  render: (args, { globals }) => {
    const card = document.createElement("vitrine-compass-card") as Card;
    card.setConfig(
      compassConfig({
        wind: args.wind !== "none",
        weather: args.weather !== "none",
        image: args.image,
      }),
    );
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
