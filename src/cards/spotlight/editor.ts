import { SPARK_FILLS } from "../../components/sparkline";
import { localize } from "../../design/i18n";
import { LEVELS } from "../../design/level";
import { type EditorKey, type Field, FormEditor, field } from "../../ha/form";
import type { HomeAssistant } from "../../ha/hass";
import { type SpotlightConfig, parseConfig } from "./config";

const SENSOR = { entity: { filter: { domain: "sensor" } } };

const schema = (hass: HomeAssistant): Field[] => {
  const t = (key: EditorKey) => localize(hass, key);
  const thresholds = {
    object: {
      multiple: true,
      label_field: "value",
      description_field: "level",
      fields: {
        value: { label: t("editor.from"), required: true, selector: { number: { mode: "box", step: "any" } } },
        level: {
          label: t("editor.level"),
          selector: {
            select: { mode: "dropdown", options: LEVELS.map((l) => ({ value: l, label: t(`editor.level_${l}`) })) },
          },
        },
        color: { label: t("editor.color"), selector: { ui_color: {} } },
      },
    },
  };
  return [
    field("device", { device: { entity: [{ domain: "sensor" }] } }, "editor.device", "editor.device_helper"),
    field("entity", SENSOR, "editor.main", "editor.main_helper"),
    field("name", { text: {} }, "editor.name"),
    field("icon", { icon: {} }, "editor.icon"),
    field("thresholds", thresholds, "editor.thresholds", "editor.thresholds_helper"),
    field(
      "entities",
      {
        object: {
          multiple: true,
          reorder: true,
          label_field: "name",
          description_field: "entity",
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
    field("show_graph", { boolean: {} }, "editor.show_graph"),
    {
      name: "graph",
      type: "expandable",
      title: t("editor.graph"),
      schema: [
        field("entity", SENSOR, "editor.graph_entity", "editor.graph_entity_helper"),
        field("hours_to_show", { number: { min: 1, max: 720, mode: "box" } }, "editor.hours_to_show"),
        field("reference", SENSOR, "editor.reference", "editor.reference_helper"),
        field(
          "fill",
          { select: { mode: "dropdown", options: SPARK_FILLS.map((f) => ({ value: f, label: t(`editor.fill_${f}`) })) } },
          "editor.fill",
          "editor.fill_helper",
        ),
      ],
    },
  ];
};

export class SpotlightCardEditor extends FormEditor<SpotlightConfig> {
  protected parse(config: unknown): SpotlightConfig {
    return parseConfig(config);
  }

  protected buildSchema(hass: HomeAssistant): Field[] {
    return schema(hass);
  }

  // The list editor only handles objects, so plain entity IDs become `{ entity }`.
  protected formData(config: SpotlightConfig): object {
    return {
      ...config,
      show_graph: config.show_graph ?? true,
      entities: config.entities?.map((e) => (typeof e === "string" ? { entity: e } : e)),
    };
  }

  // Entries without a sensor or value aren't valid yet. The graph shows by default.
  protected clean(config: SpotlightConfig): SpotlightConfig {
    const valid = (steps: SpotlightConfig["thresholds"]) => steps?.filter((s) => typeof s.value === "number");
    config.thresholds = valid(config.thresholds);
    config.entities = config.entities
      ?.map((e) => (typeof e === "string" ? { entity: e } : { ...e, thresholds: valid(e.thresholds) }))
      .filter((e) => e.entity);
    if (config.show_graph) delete config.show_graph;
    return config;
  }
}
