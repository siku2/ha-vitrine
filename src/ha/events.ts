import type { MoreInfoDetail } from "./more-info";

// The events that HA listens for, with their details.
interface HaEvents {
  "camera-aspect-ratio-changed": { aspectRatio: number };
  "camera-controls-height-changed": { height: string };
  // Makes the view lay out its cards again.
  "card-updated": undefined;
  "config-changed": { config: Record<string, unknown> };
  "hass-more-info": MoreInfoDetail;
  // HA's bottom sheet follows touches in its content, except between these two.
  "slider-interaction-start": undefined;
  "slider-interaction-stop": undefined;
}

type Detail<K extends keyof HaEvents> = HaEvents[K] extends undefined ? [] : [detail: HaEvents[K]];

export const fireHaEvent = <K extends keyof HaEvents>(
  node: HTMLElement,
  type: K,
  ...[detail]: Detail<K>
): void => {
  node.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
};
