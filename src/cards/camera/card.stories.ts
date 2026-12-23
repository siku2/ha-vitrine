import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { entityName } from "~/ha/entity";
import type { HomeAssistant } from "~/ha/hass";
import "~/index";
import type { FootageSource } from "./footage";
import { type Recording, SCENES, cameraHass, fakeSource } from "./fixtures";
import type { MoreInfoData } from "./more-info";
import { CameraView, VIEW_TAG } from "./view";

type Card = HTMLElement & {
  hass?: HomeAssistant;
  source?: FootageSource;
  setConfig(c: unknown): void;
};

const args = {
  recording: "events" as Recording,
  cameras: 1,
};

type Story = StoryObj<typeof args>;

const entities = (count: number) => SCENES.slice(0, count).map((s) => s.id);

// HA's more-info dialog around the view, sized by the same rule.
const openDialog = (hass: HomeAssistant, entity: string, data: MoreInfoData): HTMLElement => {
  const dialog = Object.assign(document.createElement("ha-adaptive-dialog"), {
    open: true,
    width: "large",
    headerTitle: entityName(hass, entity) ?? entity,
  });
  let ratio = 16 / 9;
  let controls = "0px";
  const resize = () =>
    dialog.style.setProperty(
      "--ha-dialog-width-lg",
      `clamp(580px, calc((100vh - 148px - ${controls}) * ${ratio}), 1920px)`,
    );
  dialog.addEventListener("camera-aspect-ratio-changed", (e) => {
    ratio = (e as CustomEvent<{ aspectRatio: number }>).detail.aspectRatio;
    resize();
  });
  dialog.addEventListener("camera-controls-height-changed", (e) => {
    controls = (e as CustomEvent<{ height: string }>).detail.height;
    resize();
  });
  dialog.addEventListener("closed", () => dialog.remove(), { once: true });
  const view = document.createElement(VIEW_TAG) as CameraView;
  Object.assign(view, { hass, stateObj: hass.states[entity], data });
  dialog.append(view);
  return dialog;
};

const card = (a: typeof args, language: string): Card => {
  const el = document.createElement("vitrine-camera-card") as Card;
  el.setConfig({ type: "custom:vitrine-camera-card", entities: entities(a.cameras) });
  el.hass = cameraHass(language);
  el.source = fakeSource(a.recording);
  el.addEventListener("hass-more-info", (e) => {
    const { entityId, data } = (e as CustomEvent<{ entityId: string; data: MoreInfoData }>).detail;
    el.after(openDialog(el.hass!, entityId, data));
  });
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
  render: (a, { globals }) =>
    openDialog(cameraHass(String(globals.language ?? "en")), entities(1)[0]!, {
      vitrineCamera: fakeSource(a.recording),
    }),
};
