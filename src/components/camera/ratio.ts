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

// How long to wait after a failed try. Views ask with every render.
const RETRY_MS = 60_000;

// When each camera can be tried again.
const tries = new Map<string, number>();

// Takes the ratio from a small still, for views that don't show stills themselves.
export const measureRatio = (node: HTMLElement, hass: HomeAssistant, entity: string): void => {
  const now = Temporal.Now.instant().epochMilliseconds;
  if (ratios.has(entity) || now < (tries.get(entity) ?? 0)) return;
  const state = hass.states[entity];
  const picture = state?.attributes.entity_picture;
  if (state?.state === "unavailable" || typeof picture !== "string") return;
  tries.set(entity, Infinity);
  const image = new Image();
  image.onload = () => learnRatio(node, entity, image.naturalWidth / image.naturalHeight);
  image.onerror = () => tries.set(entity, now + RETRY_MS);
  image.src = hass.hassUrl(`${picture}&width=320&height=180`);
};
