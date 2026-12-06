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
  },
  argTypes: {
    color: { control: "color", description: "Sets `--tile-color`" },
    badge: { description: "Short text on the icon. Empty hides it." },
  },
  render: (args) => html`
    <vitrine-tile
      style="width: 92px; --tile-color: ${args.color}"
      .icon=${args.icon}
      .name=${args.name}
      .state=${args.state}
      .badge=${args.badge || undefined}
      .interactive=${args.interactive}
    ></vitrine-tile>
  `,
});

export const Default = meta.story({});

export const WithBadge = meta.story({
  args: { icon: "mdi:battery-50", name: "Battery", state: "652 W", badge: "52%", color: "#4db6ac" },
});

export const NotInteractive = meta.story({
  args: { name: "Other", state: "389 W", interactive: false },
});
