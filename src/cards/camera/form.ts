import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { parseConfig } from "./config";

const schema = (): Field[] => [
  field("entities", { entity: { multiple: true, filter: { domain: "camera" } } }, "editor.cameras"),
];

export const cameraForm = (): ConfigForm => configForm(schema(), parseConfig);
