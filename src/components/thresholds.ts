import { LEVELS } from "~/design/level";
import { localize as t } from "~/i18n";
import { color, list, mapping, number, oneOf, optional } from "~/schema";

// Steps that color values from `from` upwards. A step without a level or color keeps the default color.
export const thresholdsSchema = () =>
  list(mapping({ from: number(), level: optional(oneOf(LEVELS)), color: optional(color()) }), {
    pending: "from",
  });

// The editor's selector for the same steps.
export const thresholdsSelector = () => ({
  object: {
    multiple: true,
    label_field: "from",
    fields: {
      from: {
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
});
