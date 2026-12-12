import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { SPARK_FILLS, type SparkFill } from "~/components/sparkline";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import type { Level } from "~/design/level";
import type { Period } from "~/design/period";
import { DEVICES, ENTITY_IDS, airHass } from "./fixtures";

type Card = HTMLElement & { hass?: unknown; setConfig(config: unknown): void };

const NONE = "";
const entityOptions = [NONE, ...ENTITY_IDS];

// As written in the config, before the colors are parsed.
type ConfigStep = { value: number; level?: Level; color?: string };

const THRESHOLDS: Record<string, ConfigStep[] | undefined> = {
  default: undefined,
  custom: [
    { value: 0, level: "ok" },
    { value: 200, level: "warn" },
    { value: 250, level: "bad" },
  ],
  colors: [
    { value: 0, color: "#009688" },
    { value: 150, color: "#ff5722" },
  ],
  none: [],
};

const args = {
  device: "living_room",
  entity: NONE,
  name: "",
  readings: [] as string[],
  thresholds: "default",
  trend: "" as "" | Period,
  hide_graph: false,
  hours_to_show: 24,
  reference: NONE,
  fill: "glow" as SparkFill,
  unavailable: NONE,
};

type Story = StoryObj<typeof args>;

export default {
  title: "Cards/Spotlight",
  args,
  argTypes: {
    device: {
      control: "select",
      options: [NONE, ...Object.keys(DEVICES)],
      description: "Fills in unset sensors",
    },
    entity: {
      control: "select",
      options: entityOptions,
      description: "Main sensor. Empty picks one from the device.",
    },
    name: { control: "text", description: "Empty uses the device or sensor name" },
    readings: {
      control: "check",
      options: ENTITY_IDS,
      description: "`entities`. None selected uses the other sensors of the device.",
    },
    thresholds: {
      control: "inline-radio",
      options: Object.keys(THRESHOLDS),
      description:
        "Thresholds of the main sensor. `default` uses the defaults for its device class.",
    },
    trend: {
      control: "inline-radio",
      options: ["", "1h", "3h", "24h"],
      description: "Change of the main sensor in this period. Empty hides it.",
    },
    hide_graph: { control: "boolean" },
    hours_to_show: { control: { type: "range", min: 1, max: 168 } },
    reference: {
      control: "select",
      options: entityOptions,
      description: "Dashed line at this sensor's value",
    },
    fill: { control: "inline-radio", options: SPARK_FILLS, description: "`graph.fill`" },
    unavailable: {
      control: "select",
      options: entityOptions,
      description: "Shows this sensor as unavailable",
    },
  },
  render: (args, { globals }) => {
    const thresholds = THRESHOLDS[args.thresholds];
    const graph = {
      ...(args.reference ? { reference: args.reference } : {}),
      hours_to_show: args.hours_to_show,
      fill: args.fill,
    };
    const card = document.createElement("vitrine-spotlight-card") as Card;
    card.setConfig({
      type: "custom:vitrine-spotlight-card",
      ...(args.device ? { device: args.device } : {}),
      ...(args.entity ? { entity: args.entity } : {}),
      ...(args.name ? { name: args.name } : {}),
      ...(args.readings.length > 0
        ? { entities: args.readings.map((entity: string) => ({ entity })) }
        : {}),
      ...(thresholds ? { thresholds } : {}),
      ...(args.trend ? { trend: args.trend } : {}),
      ...(args.hide_graph ? { hide_graph: true } : {}),
      graph,
    });
    card.hass = airHass({
      language: String(globals.language ?? "en"),
      unavailable: args.unavailable || undefined,
    });
    return card;
  },
} satisfies Meta<typeof args>;

export const Device: Story = {};

export const Reference: Story = {
  args: {
    device: "workshop",
    entity: "sensor.workshop_radon_1_day_average",
    thresholds: "custom",
    reference: "sensor.workshop_radon_longterm_average",
    readings: ["sensor.workshop_temperature", "sensor.workshop_humidity"],
  },
};

export const Trend: Story = {
  args: { device: NONE, entity: "sensor.living_room_pressure", trend: "3h" },
};

export const Unavailable: Story = { args: { unavailable: "sensor.living_room_carbon_dioxide" } };

export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (_args, { globals }) => {
    const card = document.createElement("vitrine-spotlight-card") as Card;
    const hass = airHass({ language: String(globals.language ?? "en") });
    const editor = cardEditor({
      card,
      hass,
      width: Number(globals.width),
      config: {
        type: "custom:vitrine-spotlight-card",
        device: "living_room",
        entities: [
          { entity: "sensor.living_room_temperature" },
          { entity: "sensor.living_room_humidity" },
        ],
        graph: { hours_to_show: 24 },
      },
    });
    card.hass = hass;
    return editor;
  },
};
