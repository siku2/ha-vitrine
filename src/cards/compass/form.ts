import { COMMON_PERIODS, formatPeriod } from "~/design/period";
import { BEAUFORT_FORCES } from "~/design/wind";
import { type Field, field } from "~/ha/form";
import { localize as t, pageLanguage } from "~/i18n";
import type { LayerType } from "./config";

const sensor = (deviceClass: string) => ({
  entity: { filter: { domain: "sensor", device_class: deviceClass } },
});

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
  field("image", { image: {} }, "editor.image", "editor.image_helper"),
  field(
    "image_rotation",
    { number: { min: 0, max: 359, mode: "slider", unit_of_measurement: "°" } },
    "editor.image_rotation",
    "editor.image_rotation_helper",
  ),
];

const wind = (): Field[] => [
  field("direction", sensor("wind_direction"), "editor.direction"),
  field("speed", sensor("wind_speed"), "editor.speed"),
  field("gust", sensor("wind_speed"), "editor.gust"),
  field(
    "periods",
    {
      select: {
        multiple: true,
        mode: "list",
        options: COMMON_PERIODS.map((p) => ({ value: p, label: formatPeriod(p, pageLanguage()) })),
      },
    },
    "editor.periods",
    "editor.periods_helper",
  ),
  field(
    "bands",
    {
      select: {
        multiple: true,
        mode: "dropdown",
        options: BEAUFORT_FORCES.slice(1).map((f) => ({
          value: f,
          label: `${f} · ${t(`beaufort.${f}`)}`,
        })),
      },
    },
    "editor.bands",
    "editor.bands_helper",
  ),
  field("color", { ui_color: {} }, "editor.color"),
];

const sun = (): Field[] => [
  field("entity", { entity: { filter: { domain: "sun" } } }, "editor.sun", "editor.sun_helper"),
  field(
    "weather",
    { entity: { filter: { domain: "weather" } } },
    "editor.weather",
    "editor.weather_helper",
  ),
];

export const layerSchema = (type: LayerType): Field[] => (type === "wind" ? wind() : sun());

// HA labels these generic names itself.
export const entityItemSchema = (): Field[] => [
  { name: "entity", selector: { entity: {} } },
  { name: "name", selector: { text: {} } },
];
