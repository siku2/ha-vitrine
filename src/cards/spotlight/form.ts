import { SPARK_FILLS } from "~/components/sparkline";
import { localize as t, pageLanguage } from "~/i18n";
import { LEVELS } from "~/design/level";
import { COMMON_PERIODS, formatPeriod } from "~/design/period";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { parseConfig } from "./config";

const SENSOR = { entity: { filter: { domain: "sensor" } } };

const schema = (): Field[] => {
  const thresholds = {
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
  };
  return [
    field(
      "device",
      { device: { entity: [{ domain: "sensor" }] } },
      "editor.device",
      "editor.device_helper",
    ),
    field("entity", SENSOR, "editor.main", "editor.main_helper"),
    field("name", { text: {} }, "editor.name"),
    // The icon picker shows the main sensor's icon as the default.
    Object.assign(field("icon", { icon: {} }, "editor.icon"), {
      context: { icon_entity: "entity" },
    }),
    field("thresholds", thresholds, "editor.thresholds", "editor.thresholds_helper"),
    field(
      "entities",
      {
        object: {
          multiple: true,
          reorder: true,
          label_field: "entity",
          description_field: "name",
          fields: {
            entity: { label: t("editor.sensor"), required: true, selector: SENSOR },
            name: { label: t("editor.name"), selector: { text: {} } },
            icon: { label: t("editor.icon"), selector: { icon: {} } },
            thresholds: { label: t("editor.thresholds"), selector: thresholds },
          },
        },
      },
      "editor.readings",
      "editor.readings_helper",
    ),
    field(
      "trend",
      {
        select: {
          mode: "dropdown",
          options: COMMON_PERIODS.map((p) => ({
            value: p,
            label: formatPeriod(p, pageLanguage()),
          })),
        },
      },
      "editor.trend",
      "editor.trend_helper",
    ),
    field("hide_graph", { boolean: {} }, "editor.hide_graph"),
    {
      name: "graph",
      type: "expandable",
      title: t("editor.graph"),
      schema: [
        field(
          "hours_to_show",
          { number: { min: 1, max: 720, mode: "box" } },
          "editor.hours_to_show",
        ),
        field("reference", SENSOR, "editor.reference", "editor.reference_helper"),
        field(
          "fill",
          {
            select: {
              mode: "dropdown",
              options: SPARK_FILLS.map((f) => ({ value: f, label: t(`editor.fill_${f}`) })),
            },
          },
          "editor.fill",
          "editor.fill_helper",
        ),
      ],
    },
  ];
};

export const spotlightForm = (): ConfigForm => configForm(schema(), parseConfig);
