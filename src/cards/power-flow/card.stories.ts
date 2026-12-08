import type { Meta, StoryObj } from "@storybook/web-components-vite";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import type { PowerFlowConfig } from "./config";
import { PRODUCERS, Simulation } from "./fixtures";

type Card = HTMLElement & { hass?: unknown; setConfig(config: PowerFlowConfig): void };

let timer: ReturnType<typeof setInterval> | undefined;

const args = {
  energyDashboard: false,
  lines: "curved" as "curved" | "busbar",
  producers: 4,
  max_consumers: 3,
  threshold: 10,
  gridAvailable: true,
  second: 20,
  live: true,
  interval: 1000,
};

type Story = StoryObj<typeof args>;

export default {
  title: "Cards/Power flow",
  // Stops the simulation when another story is shown.
  beforeEach: () => () => clearInterval(timer),
  args,
  argTypes: {
    energyDashboard: {
      description: "Leave the sensors unset and use the energy dashboard settings",
    },
    lines: { control: "inline-radio", options: ["curved", "busbar"] },
    producers: {
      control: { type: "range", min: 0, max: PRODUCERS.length },
      description: "Number of solar arrays",
    },
    max_consumers: { control: { type: "range", min: 1, max: 6 } },
    threshold: {
      control: { type: "number", min: 0 },
      description: "Minimum power in W for an active flow",
    },
    gridAvailable: { description: "Turn off to see how the card handles a missing sensor" },
    second: {
      control: { type: "range", min: 0, max: 59 },
      description: "Start time in the simulated day, which lasts one minute",
    },
    live: { description: "Advance the simulation. Off freezes the values, the dots keep moving." },
    interval: {
      control: { type: "number", min: 100, step: 100 },
      description: "Time between sensor updates in ms",
    },
  },
  render: (args, { globals }) => {
    clearInterval(timer);
    const card = document.createElement("vitrine-power-flow-card") as Card;
    const sensors = {
      producers: PRODUCERS.slice(0, args.producers).map((p) => ({
        entity: `sensor.pv_${p.id}`,
        name: p.name,
      })),
      grid: args.gridAvailable ? "sensor.grid" : "sensor.missing",
      battery: "sensor.battery",
      battery_soc: "sensor.battery_soc",
    };
    card.setConfig({
      type: "custom:vitrine-power-flow-card",
      ...(args.energyDashboard ? {} : sensors),
      max_consumers: args.max_consumers,
      threshold: args.threshold,
      lines: args.lines,
    });
    const sim = new Simulation(args.producers);
    const language = String(globals.language ?? "en");
    for (let i = 1; i < args.second; i++) sim.tick(language);
    const update = () => {
      card.hass = sim.tick(language);
    };
    update();
    if (args.live) timer = setInterval(update, args.interval);
    return card;
  },
} satisfies Meta<typeof args>;

export const Curved: Story = {};

export const Busbar: Story = { args: { lines: "busbar" } };

export const Night: Story = { args: { second: 50, live: false } };

export const ManyProducers: Story = { args: { producers: PRODUCERS.length, max_consumers: 5 } };

export const EnergyDashboard: Story = { args: { energyDashboard: true } };

export const MissingGridSensor: Story = { args: { gridAvailable: false } };

export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (_args, { globals }) => {
    clearInterval(timer);
    const language = String(globals.language ?? "en");
    const sim = new Simulation(4);
    for (let i = 1; i < 20; i++) sim.tick(language);
    const card = document.createElement("vitrine-power-flow-card") as Card;
    const hass = sim.tick(language);
    const editor = cardEditor({
      card,
      hass,
      width: Number(globals.width),
      config: {
        type: "custom:vitrine-power-flow-card",
        producers: PRODUCERS.slice(0, 4).map((p) => ({
          entity: `sensor.pv_${p.id}`,
          name: p.name,
        })),
        grid: "sensor.grid",
        battery: "sensor.battery",
        battery_soc: "sensor.battery_soc",
        max_consumers: 3,
        threshold: 10,
      },
    });
    card.hass = hass;
    timer = setInterval(() => {
      card.hass = sim.tick(language);
    }, 1000);
    return editor;
  },
};
