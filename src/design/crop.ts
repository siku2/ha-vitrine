export const SIDES = ["left", "right", "top", "bottom"] as const;

// How much to cut off each side of a picture, in percent.
export type Crop = Partial<Record<(typeof SIDES)[number], number>>;

// At least this much of the width and the height stays, in percent.
const MIN_REST = 10;

// Where the rest starts and how much it is, relative to the whole picture. Cuts that leave too
// little are scaled down.
const cut = (start = 0, end = 0): [start: number, rest: number] => {
  const scale = Math.min(1, (100 - MIN_REST) / (start + end));
  return [(start * scale) / 100, (100 - (start + end) * scale) / 100];
};

// The part that is left, relative to the whole picture.
export const cropArea = ({ left, right, top, bottom }: Crop = {}) => {
  const [x, width] = cut(left, right);
  const [y, height] = cut(top, bottom);
  return { x, y, width, height };
};

// The aspect ratio of what is left of a picture with the aspect ratio `source`.
export const cropRatio = (source: number, crop?: Crop): number => {
  const { width, height } = cropArea(crop);
  return (source * width) / height;
};
