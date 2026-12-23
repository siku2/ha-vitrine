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
