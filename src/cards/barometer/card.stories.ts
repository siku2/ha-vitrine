import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { Level } from "~/design/level";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import { PRESSURE_ID, WEATHER, type Weather, barometerHass } from "./fixtures";

type Card = HTMLElement & { hass?: HomeAssistant; setConfig(c: unknown): void };

// As written in the config, before the colors are parsed.
type ConfigStep = { value: number; level?: Level; color?: string };

const THRESHOLDS: Record<string, ConfigStep[]> = {
  none: [],
  colors: [
    { value: 950, color: "blue" },
    { value: 1000, color: "green" },
    { value: 1020, color: "amber" },
  ],
};

const args = {
  weather: "front" as Weather,
  thresholds: "none",
  unit: "hPa",
  unavailable: false,
};

type Story = StoryObj<typeof args>;

const card = (a: typeof args, language: string): Card => {
  const el = document.createElement("vitrine-barometer-card") as Card;
  const thresholds = THRESHOLDS[a.thresholds] ?? [];
  el.setConfig({
    type: "custom:vitrine-barometer-card",
    entity: PRESSURE_ID,
    ...(thresholds.length > 0 && a.unit === "hPa" ? { thresholds } : {}),
  });
  el.hass = barometerHass({
    weather: a.weather,
    language,
    unit: a.unit,
    unavailable: a.unavailable,
  });
  return el;
};

export default {
  title: "Cards/Barometer",
  args,
  argTypes: {
    weather: { control: "inline-radio", options: WEATHER },
    thresholds: {
      control: "inline-radio",
      options: Object.keys(THRESHOLDS),
      description: "Color steps, in hPa",
    },
    unit: {
      control: "inline-radio",
      options: ["hPa", "inHg", "torr"],
      description: "`torr` is a unit that HA doesn't know",
    },
    unavailable: { control: "boolean" },
  },
  render: (a, { globals }) => card(a, String(globals.language ?? "en")),
} satisfies Meta<typeof args>;

export const Front: Story = {};

export const UnknownUnit: Story = { args: { unit: "torr" } };

export const Unavailable: Story = { args: { unavailable: true } };

export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (_args, { globals }) => {
    const el = document.createElement("vitrine-barometer-card") as Card;
    const hass = barometerHass({ weather: "front", language: String(globals.language ?? "en") });
    const editor = cardEditor({
      card: el,
      hass,
      width: Number(globals.width),
      config: { type: "custom:vitrine-barometer-card", entity: PRESSURE_ID },
    });
    el.hass = hass;
    return editor;
  },
};
