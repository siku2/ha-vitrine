import {
  type Schema,
  cardConfig,
  expect,
  list,
  mapping,
  number,
  oneOf,
  optional,
  string,
} from "~/schema";
import {
  KINDS,
  LAYER_TYPES,
  type LayerConfig,
  isReserved,
  layerId,
  layerSchema,
  statLayer,
  statRef,
} from "./layers";

const ENTITY_ITEM = mapping({ entity: string(), name: optional(string()) });

export type EntityItem = { entity: string; name?: string };
export type FooterItem = string | EntityItem;

// A layer's value like `wind.gust`, or any entity.
const footerItem: Schema<FooterItem> = {
  check: (value, option) => (typeof value === "string" ? value : ENTITY_ITEM.check(value, option)),
};

const footer = list(footerItem);

// `none` hides the footer. An empty list would fall back to the defaults, like a cleared form field.
const footerList: Schema<FooterItem[] | "none"> = {
  check: (value, option) => (value === "none" ? "none" : footer.check(value, option)),
};

const anything: Schema<unknown> = { check: (value) => value };

const MEDIA = mapping({
  media_content_id: string(),
  media_content_type: optional(string()),
  metadata: optional(anything),
});

// A URL, or what HA's media field saves. Only the ID matters to the card.
const picture: Schema<string> = {
  check: (value, option) =>
    typeof value === "string" ? value : MEDIA.check(value, option).media_content_id,
};

const parse = cardConfig({
  name: optional(string()),
  // The ID of the layer whose value is in the header, or `none`. Default: the first layer.
  header: optional(string()),
  // Default: each layer's usual values.
  footer: optional(footerList),
  image: optional(picture),
  // Degrees the image is turned clockwise from north up.
  image_rotation: optional(number({ min: 0, max: 359 })),
  layers: list(layerSchema),
});

export type CompassConfig = Omit<ReturnType<typeof parse>, "layers"> & { layers: LayerConfig[] };

export const parseConfig = (config: unknown): CompassConfig => {
  const c = parse(config) as CompassConfig;
  for (const type of LAYER_TYPES)
    expect(
      KINDS[type].repeatable || c.layers.filter((l) => l.type === type).length <= 1,
      "layers",
      "config.one_layer",
      { layer: type },
    );
  // The header and footer name layers by ID.
  const layers = new Map<string, LayerConfig>();
  c.layers.forEach((layer, i) => {
    const id = layerId(layer);
    const option = `layers[${i}].id`;
    expect(!isReserved(id, layer.type), option, "config.reserved_id", { option, id });
    if (KINDS[layer.type].repeatable)
      expect(!layers.has(id), option, "config.duplicate_id", { option, id });
    layers.set(id, layer);
  });
  if (c.header && c.header !== "none")
    expect(layers.has(c.header), "header", "config.no_layer", {
      option: "header",
      layer: c.header,
    });
  // A name shows in the header, so it needs one.
  expect(c.name === undefined || c.header !== "none", "name", "config.name_without_header");
  if (c.footer !== "none")
    c.footer?.forEach((item, i) => {
      if (typeof item !== "string") return;
      const option = `footer[${i}]`;
      const id = statLayer(item);
      const layer = layers.get(id);
      expect(layer !== undefined, option, "config.no_layer", { option, layer: id });
      if (layer) oneOf(KINDS[layer.type].stats.map((key) => statRef(id, key))).check(item, option);
    });
  return c;
};

// The editor needs known layer types. The card checks the rest.
// Entity items may still lack their entity while the user picks one.
const draftItem: Schema<unknown> = {
  check: (value, option) =>
    typeof value === "string"
      ? value
      : mapping({ entity: optional(string()), name: optional(string()) }).check(value, option),
};

const layerType: Schema<unknown> = {
  check: (value, option) =>
    oneOf(LAYER_TYPES).check((value as { type?: unknown } | null)?.type, `${option}.type`),
};

export const checkEditable = (config: unknown): void => {
  const { layers, footer } = (config ?? {}) as { layers?: unknown; footer?: unknown };
  if (layers !== undefined) list(layerType).check(layers, "layers");
  if (footer !== undefined && footer !== "none") list(draftItem).check(footer, "footer");
};
