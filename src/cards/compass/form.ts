import { type Field, field } from "~/ha/form";
import { localize as t } from "~/i18n";
import type { LayerType } from "./layers";

// The card's own options. The header can be any of `types`, the layer types on the card.
export const cardSchema = (types: readonly LayerType[]): Field[] => [
  field("name", { text: {} }, "editor.name"),
  field(
    "header",
    {
      select: {
        mode: "dropdown",
        options: [
          ...types.map((value) => ({ value, label: t(`layer.${value}`) })),
          { value: "none", label: t("editor.header_none") },
        ],
      },
    },
    "editor.header",
    "editor.header_helper",
  ),
  field(
    "image",
    { media: { accept: ["image/*"], image_upload: true, hide_content_type: true } },
    "editor.image",
    "editor.image_helper",
  ),
  field(
    "image_rotation",
    { number: { min: 0, max: 359, mode: "slider", unit_of_measurement: "°" } },
    "editor.image_rotation",
    "editor.image_rotation_helper",
  ),
];

// A footer entity with an optional name.
export const entityItemSchema = (): Field[] => [
  field("entity", { entity: {} }, "editor.footer_entity"),
  field("name", { text: {} }, "editor.name"),
];
