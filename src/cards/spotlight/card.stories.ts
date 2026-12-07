import preview from "../../../.storybook/preview";
import { DEVICES, ENTITY_IDS, airHass } from "../../../.storybook/air-mock";
import { SPARK_FILLS, type SparkFill } from "../../components/sparkline";
import "../../index";
import type { Step } from "../../design/level";
import type { SpotlightConfig } from "./config";

type Card = HTMLElement & { hass?: unknown; setConfig(config: SpotlightConfig): void };

const NONE = "";
const entityOptions = [NONE, ...ENTITY_IDS];

const THRESHOLDS: Record<string, Step[] | undefined> = {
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

const meta = preview.meta({
  title: "Cards/Spotlight",
  args: {
    device: "living_room",
    entity: NONE,
    name: "",
    readings: [] as string[],
    thresholds: "default",
    hide_graph: false,
    graph_entity: NONE,
    hours_to_show: 24,
    reference: NONE,
    fill: "glow" as SparkFill,
    unavailable: NONE,
  },
  argTypes: {
    device: { control: "select", options: [NONE, ...Object.keys(DEVICES)], description: "Fills in unset sensors" },
    entity: { control: "select", options: entityOptions, description: "Main sensor. Empty picks one from the device." },
    name: { control: "text", description: "Empty uses the device or sensor name" },
    readings: {
      control: "check",
      options: ENTITY_IDS,
      description: "`entities`. None selected uses the other sensors of the device.",
    },
    thresholds: {
      control: "inline-radio",
      options: Object.keys(THRESHOLDS),
      description: "Thresholds of the main sensor. `default` uses the defaults for its device class.",
    },
    hide_graph: { control: "boolean" },
    graph_entity: { control: "select", options: entityOptions, description: "Empty uses the main sensor" },
    hours_to_show: { control: { type: "range", min: 1, max: 168 } },
    reference: { control: "select", options: entityOptions, description: "Dashed line at this sensor's value" },
    fill: { control: "inline-radio", options: SPARK_FILLS, description: "`graph.fill`" },
    unavailable: { control: "select", options: entityOptions, description: "Shows this sensor as unavailable" },
  },
  render: (args, { globals }) => {
    const thresholds = THRESHOLDS[args.thresholds];
    const graph = {
      ...(args.graph_entity ? { entity: args.graph_entity } : {}),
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
      ...(args.readings.length > 0 ? { entities: args.readings.map((entity: string) => ({ entity })) } : {}),
      ...(thresholds ? { thresholds } : {}),
      ...(args.hide_graph ? { hide_graph: true } : {}),
      graph,
    });
    card.hass = airHass({ language: String(globals.language ?? "en"), unavailable: args.unavailable || undefined });
    return card;
  },
});

export const Device = meta.story({});

export const FewReadings = meta.story({ args: { device: "hallway" } });

export const Reference = meta.story({
  args: {
    device: "workshop",
    entity: "sensor.workshop_radon_1_day_average",
    thresholds: "custom",
    reference: "sensor.workshop_radon_longterm_average",
    readings: ["sensor.workshop_temperature", "sensor.workshop_humidity"],
  },
});

export const OtherGraph = meta.story({
  args: {
    device: "greenhouse",
    entity: "sensor.weather_pressure",
    name: "Greenhouse",
    readings: ["sensor.greenhouse_temperature", "sensor.greenhouse_humidity", "sensor.greenhouse_vocs"],
  },
});

export const NoGraph = meta.story({ args: { device: "greenhouse", hide_graph: true } });

export const NoThresholds = meta.story({
  args: { device: NONE, entity: "sensor.living_room_temperature", hours_to_show: 168 },
});

export const CustomColors = meta.story({ args: { thresholds: "colors" } });

export const Unavailable = meta.story({ args: { unavailable: "sensor.living_room_carbon_dioxide" } });
