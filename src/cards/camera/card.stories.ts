import type { Meta, StoryObj } from "@storybook/web-components-vite";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import type { CameraDialogParams } from "./dialog";
import type { FootageSource } from "./footage";
import { type Recording, SCENES, cameraHass, fakeSource } from "./fixtures";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  source?: FootageSource;
  setConfig(c: unknown): void;
};
type Dialog = HTMLElement & { hass?: HomeAssistant; showDialog(p: CameraDialogParams): void };

const args = {
  recording: "events" as Recording,
  cameras: 1,
};

type Story = StoryObj<typeof args>;

const entities = (count: number) => SCENES.slice(0, count).map((s) => s.id);

const card = (a: typeof args, language: string): Card => {
  const el = document.createElement("vitrine-camera-card") as Card;
  el.setConfig({ type: "custom:vitrine-camera-card", entities: entities(a.cameras) });
  el.hass = cameraHass(language);
  el.source = fakeSource(a.recording);
  return el;
};

export default {
  title: "Cards/Camera",
  args,
  argTypes: {
    recording: {
      control: "inline-radio",
      options: ["events", "continuous"],
      description: "Record only around detections, or all the time",
    },
    cameras: { control: { type: "range", min: 1, max: SCENES.length } },
  },
  render: (a, { globals }) => card(a, String(globals.language ?? "en")),
} satisfies Meta<typeof args>;

export const Single: Story = {};

export const Grid: Story = {
  args: { cameras: 3 },
  parameters: { fullWidth: true },
};

// The dialog opens right away, for working on it.
export const Dialog: Story = {
  parameters: { fullWidth: true, controls: { exclude: ["cameras"] } },
  render: (a, { globals }) => {
    const el = document.createElement("vitrine-camera-dialog") as Dialog;
    el.hass = cameraHass(String(globals.language ?? "en"));
    el.addEventListener("dialog-closed", () => el.remove(), { once: true });
    queueMicrotask(() =>
      el.showDialog({ entity: entities(1)[0]!, source: fakeSource(a.recording) }),
    );
    return el;
  },
};
