import { localize as t } from "~/i18n";
import { PERIODS } from "~/design/period";
import { type ConfigForm, type Field, configForm, field } from "~/ha/form";
import { parseConfig } from "./config";

const sensor = (deviceClass: string) => ({
  entity: { filter: { domain: "sensor", device_class: deviceClass } },
});

const schema = (): Field[] => [
  field("direction", sensor("wind_direction"), "editor.direction"),
  field("speed", sensor("wind_speed"), "editor.speed"),
  field("gust", sensor("wind_speed"), "editor.gust"),
  field("title", { text: {} }, "editor.title"),
  field(
    "periods",
    {
      select: {
        multiple: true,
        mode: "list",
        options: PERIODS.map((p) => ({ value: p, label: t(`period.${p}`) })),
      },
    },
    "editor.periods",
    "editor.periods_helper",
  ),
  field("image", { text: {} }, "editor.image", "editor.image_helper"),
  field(
    "image_rotation",
    { number: { min: 0, max: 359, mode: "slider", unit_of_measurement: "°" } },
    "editor.image_rotation",
    "editor.image_rotation_helper",
  ),
  field("color", { ui_color: {} }, "editor.color"),
];

export const windForm = (): ConfigForm => configForm(schema(), parseConfig);
