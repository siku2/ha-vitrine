import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { parseConfig } from "./config";

const schema = (): Field[] => [
  field("entity", { entity: { filter: { domain: "camera" } } }, "editor.camera"),
  field("name", { text: {} }, "editor.name"),
];

export const cameraForm = (): ConfigForm => configForm(schema(), parseConfig);
