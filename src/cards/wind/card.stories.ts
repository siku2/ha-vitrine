import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { Period } from "~/design/period";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import { HOUSE_IMAGE, WIND, type Wind, windConfig, windHass } from "./fixtures";

type Card = HTMLElement & { hass?: HomeAssistant; setConfig(c: unknown): void };

const args = { wind: "calm" as Wind, image: true, periods: "1h,24h", color: "", greyscale: 50 };

type Story = StoryObj<typeof args>;

export default {
  title: "Cards/Wind",
  args,
  argTypes: {
    wind: { control: "inline-radio", options: WIND },
    image: { description: "Show the house below the rose" },
    periods: { control: "inline-radio", options: ["1h,24h", "24h", "1h,24h,7d"] },
    greyscale: {
      control: { type: "range", min: 0, max: 100, step: 5 },
      description: "How much of the photo's color is removed, in percent",
    },
    color: {
      control: "inline-radio",
      options: ["", "white", "black", "amber", "deep-orange", "cyan"],
      description: "Petal color. Empty uses blue.",
    },
  },
  render: (args, { globals }) => {
    const card = document.createElement("vitrine-wind-card") as Card;
    card.setConfig(
      windConfig({
        image: args.image ? HOUSE_IMAGE : undefined,
        periods: args.periods.split(",") as Period[],
        color: args.color || undefined,
      }),
    );
    card.style.setProperty("--vitrine-wind-image-filter", `grayscale(${args.greyscale}%)`);
    card.hass = windHass(args.wind, String(globals.language ?? "en"));
    return card;
  },
} satisfies Meta<typeof args>;

export const Calm: Story = {};

export const Breezy: Story = { args: { wind: "breezy" } };

export const Stormy: Story = { args: { wind: "stormy" } };

export const WithoutImage: Story = { args: { image: false, wind: "breezy" } };

export const Narrow: Story = { globals: { width: "340" } };

// Without the picture, because its data URL would fill the text field.
export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (_args, { globals }) => {
    const card = document.createElement("vitrine-wind-card") as Card;
    const hass = windHass("breezy", String(globals.language ?? "en"));
    const editor = cardEditor({
      card,
      hass,
      width: Number(globals.width),
      config: windConfig({ image: undefined, periods: ["1h", "24h"] }),
    });
    card.hass = hass;
    return editor;
  },
};
