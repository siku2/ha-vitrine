import preview from "#.storybook/preview";
import { WIND, type Wind } from "./simulation";
import type { Period } from "~/design/period";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { HOUSE_IMAGE, windConfig, windHass } from "./fixtures";

type Card = HTMLElement & { hass?: HomeAssistant; setConfig(c: unknown): void };

const meta = preview.meta({
  title: "Cards/Wind",
  args: { wind: "calm" as Wind, image: true, periods: "1h,24h", color: "", greyscale: 50 },
  argTypes: {
    wind: { control: "inline-radio", options: WIND },
    image: { description: "Show the house below the rose" },
    periods: { control: "inline-radio", options: ["1h,24h", "24h", "1h,24h,7d"] },
    greyscale: { control: { type: "range", min: 0, max: 100, step: 5 }, description: "How much of the photo's color is removed, in percent" },
    color: { control: "inline-radio", options: ["", "white", "black", "amber", "deep-orange", "cyan"], description: "Petal color. Empty uses blue." },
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
});

export const Calm = meta.story({});

export const Breezy = meta.story({ args: { wind: "breezy" } });

export const Stormy = meta.story({ args: { wind: "stormy" } });

export const WithoutImage = meta.story({ args: { image: false, wind: "breezy" } });

export const Narrow = meta.story({ globals: { width: "340" } });
