import type { HomeAssistant } from "~/ha/hass";

export const DEFAULT_RATIO = 16 / 9;

// The aspect ratio of each camera, known once a still of it has loaded.
const ratios = new Map<string, number>();

export const cameraRatio = (entity: string): number => ratios.get(entity) ?? DEFAULT_RATIO;

// Fires when a camera's aspect ratio becomes known or changes.
export class RatioEvent extends Event {
  constructor() {
    super("ratio-change", { bubbles: true, composed: true });
  }
}

export const learnRatio = (node: HTMLElement, entity: string, ratio: number): void => {
  if (!Number.isFinite(ratio) || ratio <= 0 || ratios.get(entity) === ratio) return;
  ratios.set(entity, ratio);
  node.dispatchEvent(new RatioEvent());
};

const measured = new Set<string>();

// Takes the ratio from a small still, for views that don't show stills themselves.
export const measureRatio = (node: HTMLElement, hass: HomeAssistant, entity: string): void => {
  const picture = hass.states[entity]?.attributes.entity_picture;
  if (ratios.has(entity) || measured.has(entity) || typeof picture !== "string") return;
  measured.add(entity);
  const image = new Image();
  image.onload = () => learnRatio(node, entity, image.naturalWidth / image.naturalHeight);
  // The next update tries again.
  image.onerror = () => measured.delete(entity);
  image.src = hass.hassUrl(`${picture}&width=320&height=180`);
};
