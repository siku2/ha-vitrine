import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { type Recording, SCENES, cameraHass, fakeSource } from "~/components/camera/fixtures";
import type { FootageSource } from "~/components/camera/source";
import { openCamera } from "~/components/camera/view";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import { cardEditor } from "~/testing/editor/editor";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  source?: FootageSource;
  setConfig(c: unknown): void;
};

const args = {
  entity: SCENES[0]!.id,
  recording: "events" as Recording,
};

type Story = StoryObj<typeof args>;

const config = (entity: string) => ({ type: "custom:vitrine-camera-card", entity });

const cameraCard = (a: typeof args, language: string): Card => {
  const card = document.createElement("vitrine-camera-card") as Card;
  card.setConfig(config(a.entity));
  card.source = fakeSource(a.recording);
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
  },
  render: (a, { globals }) => cameraCard(a, String(globals.language ?? "en")),
} satisfies Meta<typeof args>;

export const Default: Story = {};

// The dialog opens right away, for working on it.
export const Dialog: Story = {
  render: (a, { globals }) => {
    const card = cameraCard(a, String(globals.language ?? "en"));
    requestAnimationFrame(() => openCamera(card, a.entity, card.source));
    return card;
  },
};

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
      config: config(a.entity),
    });
  },
};
