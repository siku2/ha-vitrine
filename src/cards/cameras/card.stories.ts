import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { SCENES } from "~/testing/cameras/scenes";
import { type Network, type Recording, cameraHass } from "~/testing/cameras/server";
import "~/testing/cameras/stream";
import { cardEditor } from "~/testing/editor/editor";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  setConfig(c: unknown): void;
};

const args = {
  count: 4,
  recording: "events" as Recording,
  network: "fast" as Network,
  offline: false,
  icons: false,
  height: 800,
};

type Story = StoryObj<typeof args>;

const FISHEYE = { left: 8, right: 8, top: 36, bottom: 17 };

const ICONS = ["mdi:door", "mdi:flower", "mdi:garage", "mdi:car"];

const config = ({ count, icons }: typeof args) => ({
  type: "custom:vitrine-cameras-card",
  cameras: SCENES.slice(0, count).map((s, i) => ({
    entity: s.id,
    ...(icons && ICONS[i] && { icon: ICONS[i] }),
    ...(s.fisheye && { crop: FISHEYE }),
  })),
});

// Every change of a control renders the story again. The card stays the same.
let card: Card | undefined;
let shown: Recording | undefined;

const camerasCard = (a: typeof args, language: string): Card => {
  // The card wouldn't load the other recordings right away.
  if (!card?.isConnected || shown !== a.recording)
    card = document.createElement("vitrine-cameras-card") as Card;
  shown = a.recording;
  card.setConfig(config(a));
  const { recording, network } = a;
  card.hass = cameraHass(language, {
    recording,
    network,
    ...(a.offline && { offline: SCENES[0]!.id }),
  });
  return card;
};

export default {
  title: "Cards/Cameras",
  args,
  argTypes: {
    count: { control: { type: "range", min: 1, max: SCENES.length } },
    recording: { control: "inline-radio", options: ["events", "continuous"] },
    network: { control: "inline-radio", options: ["fast", "slow", "failing"] },
    offline: { description: "The first camera has no live picture" },
    height: { control: { type: "range", min: 560, max: 1200, step: 20 } },
  },
  parameters: { fullWidth: true },
  render: (a, { globals }) =>
    html`<div style="height: ${a.height}px">
      ${camerasCard(a, String(globals.language ?? "en"))}
    </div>`,
} satisfies Meta<typeof args>;

// Like in a panel view, where the card fills the page.
export const Default: Story = {};

export const Editor: Story = {
  parameters: { controls: { disable: true } },
  render: (a, { globals }) => {
    const preview = camerasCard(a, String(globals.language ?? "en"));
    return cardEditor({
      card: preview,
      hass: preview.hass!,
      width: Number(globals.width),
      config: config(a),
    });
  },
};
