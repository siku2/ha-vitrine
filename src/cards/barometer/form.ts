import { thresholdsSelector } from "~/components/thresholds";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { parseConfig } from "./config";

const schema = (): Field[] => [
  field(
    "entity",
    { entity: { filter: { domain: "sensor", device_class: "atmospheric_pressure" } } },
    "editor.pressure",
  ),
  field("name", { text: {} }, "editor.name"),
  field("min", { number: { mode: "box", step: "any" } }, "editor.min", "editor.range_helper"),
  field("max", { number: { mode: "box", step: "any" } }, "editor.max"),
  field(
    "thresholds",
    thresholdsSelector(),
    "editor.thresholds",
    "editor.pressure_thresholds_helper",
  ),
];

export const barometerForm = (): ConfigForm => configForm(schema(), parseConfig);
