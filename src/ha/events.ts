// The events that HA listens for, with their details.
export interface HaEvents {
  "camera-aspect-ratio-changed": { aspectRatio: number };
  "camera-controls-height-changed": { height: string };
  // Makes the view lay out its cards again.
  "card-updated": undefined;
  "config-changed": { config: Record<string, unknown> };
  "hass-more-info": { entityId: string; data?: object };
  // HA's bottom sheet follows touches in its content, except between these two.
  "slider-interaction-start": undefined;
  "slider-interaction-stop": undefined;
}

type HaEventMap = { [K in keyof HaEvents]: CustomEvent<HaEvents[K]> };

declare global {
  interface WindowEventMap extends HaEventMap {}
}

type Detail<K extends keyof HaEvents> = HaEvents[K] extends undefined ? [] : [detail: HaEvents[K]];

export const fireHaEvent = <K extends keyof HaEvents>(
  node: HTMLElement,
  type: K,
  ...[detail]: Detail<K>
): void => {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
};
