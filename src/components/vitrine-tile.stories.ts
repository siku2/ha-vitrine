import { html } from "lit";
import preview from "../../.storybook/preview";
import "./vitrine-tile";

const meta = preview.meta({
  title: "Components/Tile",
  args: {
    icon: "mdi:home-outline",
    name: "House",
    state: "1.20 kW",
    badge: "",
    color: "#ff9800",
    interactive: true,
    stateIcon: "",
    stateIconEnd: false,
  },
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
});

export const Default = meta.story({});

export const WithBadge = meta.story({
  args: { icon: "mdi:battery-50", name: "Battery", state: "652 W", badge: "52%", color: "#4db6ac" },
});

export const WithStateIcon = meta.story({
  args: { icon: "mdi:battery-50", name: "Battery", state: "1.50 kW", stateIcon: "mdi:arrow-left", stateIconEnd: true },
});

export const NotInteractive = meta.story({
  args: { name: "Other", state: "389 W", interactive: false },
});
