import { CROP_SELECTOR } from "~/components/camera/crop-config";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { localize as t } from "~/i18n";
import { parseConfig } from "./config";

const CAMERA = { entity: { filter: { domain: "camera" } } };

const schema = (): Field[] => [
  field(
    "cameras",
    {
      object: {
        multiple: true,
        reorder: true,
        label_field: "entity",
        description_field: "name",
        fields: {
          entity: { label: t("editor.camera"), required: true, selector: CAMERA },
          name: { label: t("editor.name"), selector: { text: {} } },
          color: { label: t("editor.color"), selector: { ui_color: {} } },
          icon: { label: t("editor.icon"), selector: { icon: {} } },
          crop: {
            label: t("editor.crop"),
            selector: {
              object: {
                fields: {
                  left: { label: t("editor.crop_left"), selector: CROP_SELECTOR },
                  right: { label: t("editor.crop_right"), selector: CROP_SELECTOR },
                  top: { label: t("editor.crop_top"), selector: CROP_SELECTOR },
                  bottom: { label: t("editor.crop_bottom"), selector: CROP_SELECTOR },
                },
              },
            },
          },
        },
      },
    },
    "editor.cameras",
  ),
];

export const cameraWallForm = (): ConfigForm => configForm(schema(), parseConfig);
