import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { HomeAssistant } from "~/ha/hass";
import type { Period } from "~/design/period";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import {
  WEATHER,
  IDS,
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
  direction: "none" as "none" | "camera" | "moon" | "both",
  directionsToSun: false,
  windToSun: "never" as "never" | "now" | "gusting",
  periods: "1h,24h",
  color: "",
  greyscale: 50,
  petalOpacity: 75,
  header: "first" as "first" | "wind" | "sun" | "direction" | "moon" | "none",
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

const atSun = (hass: HomeAssistant, id: string): HomeAssistant => {
  const st = hass.states[id];
  const azimuth = hass.states["sun.sun"]?.attributes.azimuth;
  if (!st || typeof azimuth !== "number") return hass;
  return {
    ...hass,
    states: { ...hass.states, [id]: { ...st, state: azimuth.toFixed(1) } },
  };
};

const windAtSun = (hass: HomeAssistant) => atSun(hass, IDS.direction);

// Away and at the sun in turns: long enough to lift and return, then gusts too short to move it.
const SWINGS = [8000, 8000, 20000, 2000, 2000, 2000, 2000, 2000];

// Stops once the card is gone, like after a change in the controls.
const gust = (card: Card, hass: HomeAssistant) => {
  let step = 0;
  const next = () => {
    if (step > 0 && !card.isConnected) return;
    card.hass = step % 2 === 0 ? hass : windAtSun(hass);
    setTimeout(next, SWINGS[step++ % SWINGS.length]);
  };
  next();
};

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
    direction: {
      control: "inline-radio",
      options: ["none", "camera", "moon", "both"],
      description: "Add direction layers for an invented camera, the moon and its phase, or both",
    },
    directionsToSun: { description: "Point the direction layers at the sun" },
    windToSun: {
      control: "inline-radio",
      options: ["never", "now", "gusting"],
      description:
        "Turn the wind toward the sun now, or swing it there and back, slowly and then in short gusts",
    },
    periods: { control: "inline-radio", options: ["1h,24h", "24h", "1h,24h,7d", "3h,12h,3d"] },
    color: {
      control: "inline-radio",
      options: ["", "white", "black", "amber", "deep-orange", "cyan"],
      description: "Petal color. Empty uses the primary color.",
    },
    header: {
      control: "inline-radio",
      options: ["first", "wind", "sun", "direction", "moon", "none"],
    },
    footer: { control: "inline-radio", options: Object.keys(FOOTERS) },
    greyscale: {
      control: { type: "range", min: 0, max: 100, step: 5 },
      description: "How much of the photo's color is removed, in percent",
    },
    petalOpacity: {
      control: { type: "range", min: 0, max: 100, step: 5 },
      description: "Opacity of the wind rose petals, in percent",
    },
  },
  render: (args, { globals }) => {
    const card = document.createElement("vitrine-compass-card") as Card;
    card.setConfig(
      compassConfig({
        wind: args.wind !== "none",
        weather: args.weather !== "none",
        image: args.image,
        direction: args.direction === "camera" || args.direction === "both",
        moon: args.direction === "moon" || args.direction === "both",
        periods: args.periods.split(",") as Period[],
        ...(args.color ? { color: args.color } : {}),
        ...(args.header === "first" ? {} : { header: args.header }),
        ...(FOOTERS[args.footer] ? { footer: FOOTERS[args.footer] } : {}),
      }),
    );
    card.style.setProperty("--vitrine-compass-image-filter", `grayscale(${args.greyscale}%)`);
    card.style.setProperty("--vitrine-wind-opacity", `${args.petalOpacity}%`);
    let hass = compassHass({
      language: String(globals.language ?? "en"),
      wind: args.wind === "none" ? "calm" : args.wind,
      at: todayAt(args.hour),
      ...(args.weather === "none" ? {} : { weather: args.weather }),
    });
    if (args.directionsToSun)
      for (const id of ["sensor.driveway_camera_pan", "sensor.moon_azimuth"])
        hass = atSun(hass, id);
    card.hass = args.windToSun === "now" ? windAtSun(hass) : hass;
    if (args.windToSun === "gusting") gust(card, hass);
    return card;
  },
} satisfies Meta<typeof args>;

export const WindAndSun: Story = {};

export const Cloudy: Story = { args: { weather: "cloudy" } };

export const Night: Story = { args: { hour: 23 } };

export const SunOnly: Story = { args: { wind: "none", hour: 10 } };

export const PickedFooter: Story = { args: { header: "sun", footer: "picked" } };

export const CompassOnly: Story = { args: { header: "none", footer: "none" } };

export const Direction: Story = {
  args: { wind: "none", direction: "camera", header: "direction" },
};

export const MoonPhase: Story = {
  args: { wind: "none", direction: "moon", header: "moon" },
};

export const SeveralDirections: Story = {
  args: { wind: "none", direction: "both", header: "moon" },
};

export const StackedMarkers: Story = {
  args: { direction: "both", directionsToSun: true, windToSun: "now" },
};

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
