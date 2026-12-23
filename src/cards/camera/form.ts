import { CROP_SELECTOR } from "~/components/camera/crop-config";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import type { EditorKey } from "~/ha/form";
import { localize } from "~/i18n";
import { parseConfig } from "./config";

const side = (name: string, label: EditorKey): Field => field(name, CROP_SELECTOR, label);

const schema = (): Field[] => [
  field("entity", { entity: { filter: { domain: "camera" } } }, "editor.camera"),
  field("name", { text: {} }, "editor.name"),
  {
    name: "crop",
    type: "expandable",
    title: localize("editor.crop"),
    schema: [
      side("left", "editor.crop_left"),
      side("right", "editor.crop_right"),
      side("top", "editor.crop_top"),
      side("bottom", "editor.crop_bottom"),
    ],
  },
];

export const cameraForm = (): ConfigForm => configForm(schema(), parseConfig);
