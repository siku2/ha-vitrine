import { localize as t } from "../../design/i18n";
import { type ConfigForm, type Field, configForm, field } from "../../ha/form";
import { parseConfig } from "./config";

const POWER = { entity: { filter: { domain: "sensor", device_class: "power" } } };
const COLOR = { ui_color: {} };

const schema = (): Field[] => [
    field(
      "producers",
      {
        object: {
          multiple: true,
          reorder: true,
          label_field: "name",
          description_field: "entity",
          fields: {
            entity: { label: t("editor.entity"), required: true, selector: POWER },
            name: { label: t("editor.name"), selector: { text: {} } },
            icon: { label: t("editor.icon"), selector: { icon: {} } },
            color: { label: t("editor.color"), selector: COLOR },
          },
        },
      },
      "editor.producers",
      "editor.producers_helper",
    ),
    field("grid", POWER, "editor.grid", "editor.grid_helper"),
    field("battery", POWER, "editor.battery", "editor.battery_helper"),
    field(
      "battery_soc",
      { entity: { filter: { domain: "sensor", device_class: "battery" } } },
      "editor.battery_soc",
      "editor.battery_soc_helper",
    ),
    field("house", POWER, "editor.house", "editor.house_helper"),
    field("autarky", { entity: { filter: { domain: "sensor" } } }, "editor.autarky", "editor.autarky_helper"),
    {
      name: "",
      type: "expandable",
      flatten: true,
      title: t("editor.display"),
      schema: [
        field(
          "lines",
          {
            select: {
              mode: "box",
              options: [
                { value: "curved", label: t("editor.lines_curved") },
                { value: "busbar", label: t("editor.lines_busbar") },
              ],
            },
          },
          "editor.lines",
        ),
        field(
          "max_consumers",
          { number: { min: 0, max: 8, mode: "box" } },
          "editor.max_consumers",
          "editor.max_consumers_helper",
        ),
        field(
          "threshold",
          { number: { min: 0, mode: "box", unit_of_measurement: "W" } },
          "editor.threshold",
          "editor.threshold_helper",
        ),
      ],
    },
    {
      name: "colors",
      type: "expandable",
      title: t("editor.colors"),
      schema: [
        field("solar", COLOR, "editor.color_solar"),
        field("grid", COLOR, "editor.color_grid"),
        field("battery", COLOR, "editor.color_battery"),
        field("consumer", COLOR, "editor.color_consumer"),
      ],
    },
];

export const powerFlowForm = (): ConfigForm => configForm(schema(), parseConfig);
