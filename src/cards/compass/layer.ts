import type { HomeAssistant } from "~/ha/hass";

export interface LayerHeader {
  // Opens with a click on the value.
  entity: string;
  value: unknown;
  secondary: string[];
  // Next to the value, like a period picker.
  controls?: unknown;
}

export interface LayerStat {
  label: string;
  value: unknown;
  // Makes the value open this entity.
  entity?: string;
  when?: string;
}

// One kind of data on the compass. The first layer fills the header, all of them add stats.
export interface CompassLayer {
  // The card updates when one of these changes.
  readonly entities: readonly string[];
  // Opens with a click on the compass.
  readonly target: string;
  // CSS custom properties for the card, like a configured color.
  readonly style?: string;
  header(hass: HomeAssistant): LayerHeader;
  // SVG on top of the compass disc.
  draw(hass: HomeAssistant, onImage: boolean): unknown;
  // HTML over the compass, placed with `placeAt`.
  overlay?(hass: HomeAssistant): unknown;
  // The bearing on the ring that the overlay covers. The cardinal letter there fades out.
  covers?(hass: HomeAssistant): number | undefined;
  // Below the compass, like a legend.
  below?(hass: HomeAssistant): unknown;
  stats(hass: HomeAssistant): LayerStat[];
  // What the layer shows, for screen readers.
  summary(hass: HomeAssistant): string;
  // Called with each new `hass` that changes one of `entities`, the locale or the config.
  sync?(hass: HomeAssistant): void;
  // Stops loading when the layer is replaced.
  dispose?(): void;
}
