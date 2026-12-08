import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import "./vitrine-tile";

const args = {
  icon: "mdi:home-outline",
  name: "House",
  state: "1.20 kW",
  badge: "",
  color: "#ff9800",
  interactive: true,
  stateIcon: "",
  stateIconEnd: false,
};

type Story = StoryObj<typeof args>;

export default {
  title: "Components/Tile",
  args,
  argTypes: {
    color: { control: "color", description: "Sets `--tile-color`" },
    badge: { description: "Short text on the icon. Empty hides it." },
    stateIcon: { description: "Icon next to the state. Empty hides it." },
    stateIconEnd: { description: "Put the state icon after the state" },
  },
  render: (args) => html`
    <vitrine-tile
      style="width: 92px; --tile-color: ${args.color}"
      .icon=${args.icon}
      .name=${args.name}
      .state=${args.state}
      .badge=${args.badge || undefined}
      .interactive=${args.interactive}
      .stateIcon=${args.stateIcon || undefined}
      .stateIconLabel=${"Charging"}
      .stateIconEnd=${args.stateIconEnd}
    ></vitrine-tile>
  `,
} satisfies Meta<typeof args>;

export const Default: Story = {};

export const WithBadge: Story = {
  args: { icon: "mdi:battery-50", name: "Battery", state: "652 W", badge: "52%", color: "#4db6ac" },
};

export const WithStateIcon: Story = {
  args: {
    icon: "mdi:battery-50",
    name: "Battery",
    state: "1.50 kW",
    stateIcon: "mdi:arrow-left",
    stateIconEnd: true,
  },
};

export const NotInteractive: Story = {
  args: { name: "Other", state: "389 W", interactive: false },
};
