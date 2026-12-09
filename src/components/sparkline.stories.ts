import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { epochMs } from "~/design/epoch";
import type { Step } from "~/design/level";
import type { Sample } from "~/ha/history";
import { SPARK_FILLS, type SparkFill } from "./sparkline";

const SHAPES = {
  crossing: (t: number) => 60 + 280 * t + 30 * Math.sin(t * 14),
  wave: (t: number) => 200 + 140 * Math.sin(t * Math.PI * 4),
  falling: (t: number) => 340 - 260 * t,
  flat: () => 150,
  noisy: (t: number) => 180 + 120 * Math.sin(t * 9) + 50 * Math.sin(t * 57),
};

const THRESHOLDS: Record<string, Step[]> = {
  none: [],
  levels: [
    { value: 0, level: "ok" },
    { value: 100, level: "warn" },
    { value: 300, level: "bad" },
  ],
  colors: [
    { value: 0, color: "#009688" },
    { value: 200, color: "#ff5722" },
  ],
};

const samples = (shape: keyof typeof SHAPES, count: number): Sample[] =>
  Array.from({ length: count }, (_, i) => {
    const t = count > 1 ? i / (count - 1) : 0;
    return [epochMs(t * 24 * 3_600_000), SHAPES[shape](t)] as const;
  });

const args = {
  fill: "glow" as SparkFill,
  thresholds: "levels",
  shape: "crossing" as keyof typeof SHAPES,
  points: 48,
  reference: true,
  height: 96,
};

type Story = StoryObj<typeof args>;

export default {
  title: "Components/Sparkline",
  args,
  argTypes: {
    fill: { control: "inline-radio", options: SPARK_FILLS },
    thresholds: { control: "inline-radio", options: Object.keys(THRESHOLDS) },
    shape: { control: "select", options: Object.keys(SHAPES) },
    points: { control: { type: "range", min: 1, max: 96 } },
    reference: { description: "Dashed line at 220" },
    height: {
      control: { type: "range", min: 32, max: 240 },
      description: "Height in px. The width follows the frame.",
    },
  },
  render: (args) => html`
    <vitrine-sparkline
      style="height: ${args.height}px"
      .samples=${samples(args.shape, args.points)}
      .steps=${THRESHOLDS[args.thresholds] ?? []}
      .reference=${args.reference ? 220 : null}
      .fill=${args.fill}
    ></vitrine-sparkline>
  `,
} satisfies Meta<typeof args>;

export const Glow: Story = {};

export const Bands: Story = { args: { fill: "bands" } };

export const Vertical: Story = { args: { fill: "vertical", shape: "wave" } };

export const NoThresholds: Story = { args: { thresholds: "none", reference: false } };

export const SinglePoint: Story = { args: { points: 1 } };
