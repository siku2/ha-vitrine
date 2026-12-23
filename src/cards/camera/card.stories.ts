import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { sourceFor } from "~/components/camera/protect-source";
import { openCamera } from "~/components/camera/view";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { SCENES } from "~/testing/cameras/scenes";
import { type Network, type Recording, cameraHass } from "~/testing/cameras/server";
import "~/testing/cameras/stream";
import { cardEditor } from "~/testing/editor/editor";
import { parseConfig } from "./config";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  setConfig(c: unknown): void;
};

const args = {
  entity: SCENES[0]!.id,
  recording: "events" as Recording,
  network: "fast" as Network,
  offline: false,
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
};

type Story = StoryObj<typeof args>;

const config = ({ entity, left, right, top, bottom }: typeof args) => ({
  type: "custom:vitrine-camera-card",
  entity,
  crop: { left, right, top, bottom },
});

const side = { control: { type: "range", min: 0, max: 90 } } as const;

const cameraCard = (a: typeof args, language: string): Card => {
  const card = document.createElement("vitrine-camera-card") as Card;
  card.setConfig(config(a));
  const { recording, network, entity } = a;
  card.hass = cameraHass(language, {
    recording,
    network,
    ...(a.offline && { offline: entity }),
  });
  return card;
};

export default {
  title: "Cards/Camera",
  args,
  argTypes: {
    entity: { control: "inline-radio", options: SCENES.map((s) => s.id) },
    recording: {
      control: "inline-radio",
      options: ["events", "continuous"],
      description: "Record only around detections, or all the time",
    },
    network: {
      control: "inline-radio",
      options: ["fast", "slow", "failing"],
      description: "How loading live and recorded video goes",
    },
    offline: { description: "The camera has no live picture" },
    left: side,
    right: side,
    top: side,
    bottom: side,
  },
  render: (a, { globals }) => cameraCard(a, String(globals.language ?? "en")),
} satisfies Meta<typeof args>;

export const Default: Story = {};

let shown: Recording | undefined;

// The dialog opens right away, for working on it. Changing a control updates it.
export const Dialog: Story = {
  render: (a, { globals }) => {
    const card = cameraCard(a, String(globals.language ?? "en"));
    requestAnimationFrame(() => {
      // An open dialog wouldn't load the other recordings.
      if (shown !== a.recording) document.querySelector("ha-more-info-dialog")?.remove();
      shown = a.recording;
      openCamera(card, a.entity, sourceFor(card.hass!, a.entity), parseConfig(config(a)).crop);
    });
    return card;
  },
};

// A square fisheye picture without its ceiling.
const fisheye = { entity: "camera.carport", left: 8, right: 8, top: 36, bottom: 17 };

export const Cropped: Story = { args: fisheye };

export const CroppedDialog: Story = { args: fisheye, render: Dialog.render! };

export const Missing: Story = {
  args: { entity: "camera.gone" },
  argTypes: { entity: { control: false } },
};

export const Editor: Story = {
  parameters: { fullWidth: true, controls: { disable: true } },
  render: (a, { globals }) => {
    const card = cameraCard(a, String(globals.language ?? "en"));
    return cardEditor({
      card,
      hass: card.hass!,
      width: Number(globals.width),
      config: config(a),
    });
  },
};
