import type { HomeAssistant } from "~/ha/hass";

export interface LayerHeader {
  // Opens with a click on the value.
  entity: string;
  value: unknown;
  secondary: string[];
}

export interface LayerStat {
  label: string;
  value: unknown;
  // Makes the value open this entity.
  entity?: string;
  // A second line under the value, like when a peak was.
  detail?: string;
}

// One kind of data on the compass. The card picks which layer fills the header and which values go in the footer.
export interface CompassLayer {
  // Shown above the header value when the card has no name.
  readonly name: string;
  // The card updates when one of these changes.
  readonly entities: readonly string[];
  // Opens with a click on the compass.
  readonly target: string;
  // CSS custom properties for the card, like a configured color.
  readonly style?: string;
  header(hass: HomeAssistant): LayerHeader;
  // In the header's corner, like a period picker. Shown whichever layer fills the header.
  controls?(hass: HomeAssistant): unknown;
  // SVG on top of the compass disc.
  draw(hass: HomeAssistant, onImage: boolean): unknown;
  // HTML over the compass, placed with `placeAt`.
  overlay?(hass: HomeAssistant): unknown;
  // The bearing on the ring that the overlay covers. The cardinal letter there fades out.
  covers?(hass: HomeAssistant): number | undefined;
  // Below the compass, like a legend.
  below?(hass: HomeAssistant): unknown;
  // One of the layer's footer values. Undefined when the layer can't show it, like a gust without a gust sensor.
  stat(hass: HomeAssistant, key: string): LayerStat | undefined;
  // The footer values when the card doesn't list any.
  defaultStats(hass: HomeAssistant): readonly string[];
  // What the layer shows, for screen readers.
  summary(hass: HomeAssistant): string;
  // Called with each new `hass` that changes one of `entities`, the locale or the config.
  sync?(hass: HomeAssistant): void;
  // Stops loading when the layer is replaced.
  dispose?(): void;
}
