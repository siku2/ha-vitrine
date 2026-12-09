import { LEVELS } from "~/design/level";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { localize as t } from "~/i18n";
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
    {
      object: {
        multiple: true,
        label_field: "value",
        fields: {
          value: {
            label: t("editor.from"),
            required: true,
            selector: { number: { mode: "box", step: "any" } },
          },
          level: {
            label: t("editor.level"),
            selector: {
              select: {
                mode: "dropdown",
                options: LEVELS.map((l) => ({ value: l, label: t(`editor.level_${l}`) })),
              },
            },
          },
          color: { label: t("editor.color"), selector: { ui_color: {} } },
        },
      },
    },
    "editor.thresholds",
    "editor.pressure_thresholds_helper",
  ),
];

export const barometerForm = (): ConfigForm => configForm(schema(), parseConfig);
