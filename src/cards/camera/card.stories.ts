import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { type Recording, SCENES, cameraHass, fakeSource } from "~/components/camera/fixtures";
import type { FootageSource } from "~/components/camera/source";
import { openCamera } from "~/components/camera/view";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";
import { parseConfig } from "./config";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  source?: FootageSource;
  setConfig(c: unknown): void;
};

const args = {
  entity: SCENES[0]!.id,
  recording: "events" as Recording,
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

// Every change of a control renders the story again. The recordings stay the same.
const sources = new Map<Recording, FootageSource>();

const sourceOf = (recording: Recording): FootageSource => {
  const source = sources.get(recording) ?? fakeSource(recording);
  sources.set(recording, source);
  return source;
};

const cameraCard = (a: typeof args, language: string): Card => {
  const card = document.createElement("vitrine-camera-card") as Card;
  card.setConfig(config(a));
  card.source = sourceOf(a.recording);
  card.hass = cameraHass(language);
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
      openCamera(card, a.entity, card.source, parseConfig(config(a)).crop);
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
