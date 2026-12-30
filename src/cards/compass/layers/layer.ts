import type { CSSResult, ReactiveControllerHost } from "lit";
import type { Icon } from "~/design/icon";
import type { Field } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import type { Shape } from "~/schema";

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

// One layer on the compass. The card picks which layer fills the header and which values go in the footer.
export interface CompassLayer<C = unknown> {
  // The card updates when one of these changes.
  readonly entities: readonly string[];
  // Opens with a click on the compass.
  readonly target: string;
  // CSS custom properties for what the layer draws, like a configured color.
  readonly style?: string;
  // Takes a changed config of the same type, keeping loaded data.
  setConfig(config: C): void;
  // Above the header value when the card has no name.
  name(hass: HomeAssistant): string;
  header(hass: HomeAssistant): LayerHeader;
  // In the header's corner, like a period picker.
  controls?(hass: HomeAssistant): unknown;
  // SVG on top of the compass disc.
  draw(hass: HomeAssistant, onImage: boolean): unknown;
  // HTML over the compass, placed with `placeAt`. `lifted` tells whether a badge at a bearing moves off the ring, clear of the `marks`.
  overlay?(hass: HomeAssistant, lifted: (bearing: number) => boolean): unknown;
  // Bearings of marks drawn on the ring, like the wind direction.
  marks?(hass: HomeAssistant): readonly number[];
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

export type LayerHost = ReactiveControllerHost & HTMLElement;

// Everything the card and the editor need to know about one type of layer.
export interface LayerKind<T extends string, S extends Shape, K extends string> {
  readonly type: T;
  readonly icon: Icon;
  // Several can be on the compass, each with its own `id`.
  readonly repeatable?: boolean;
  // The options, besides `type`.
  readonly shape: S;
  // The values it can add to the footer, as `<id>.<key>`.
  readonly stats: readonly K[];
  readonly styles: CSSResult;
  label(): string;
  statLabel(key: K): string;
  // The footer values that this config can show, like a gust only with a gust sensor.
  available(config: Record<string, unknown>): readonly K[];
  // The footer values when the card doesn't list any. The layer may sort them at runtime.
  defaults(config: Record<string, unknown>): readonly K[];
  form(): Field[];
  // The options of a new layer in the editor, like sensors that fit.
  draft(hass: HomeAssistant): Record<string, unknown>;
  // Drops options that an edit in the editor made stale, like an attribute of the old entity.
  revise?(before: Record<string, unknown>, after: Record<string, unknown>): Record<string, unknown>;
  // What the editor shows under the layer's name, like its sensor.
  describe(hass: HomeAssistant, config: Record<string, unknown>): string;
  create(host: LayerHost, config: unknown): CompassLayer;
}
