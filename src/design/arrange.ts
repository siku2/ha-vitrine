export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const RATIO = 16 / 9;
// Small tiles are at most a third as wide or high as the large ones together.
const MIN_SMALL = 3;
const MAX_SMALL = 6;

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

const widthOf = (rects: readonly Rect[]): number =>
  Math.max(...rects.map((r) => r.x + r.width)) - Math.min(...rects.map((r) => r.x));

interface Layout {
  main: Rect[];
  side: Rect[];
}

// The one with the largest main tiles, out of those that are at least this wide if there are any.
const largest = (all: readonly Layout[], width: number): Layout | undefined => {
  const wide = all.filter((o) => widthOf([...o.main, ...o.side]) >= width);
  return (wide.length > 0 ? wide : all).reduce<Layout | undefined>(
    (a, b) => (a && area(a.main) >= area(b.main) ? a : b),
    undefined,
  );
};

const area = (rects: readonly Rect[]): number =>
  rects.reduce((sum, r) => sum + r.width * r.height, 0);

// Rows of 16:9 tiles, as large as they fit. The last row is centered.
const grid = (count: number, box: Rect, gap: number, fill: number): Rect[] => {
  const all = range(count).map((c) => {
    const columns = c + 1;
    const rows = Math.ceil(count / columns);
    const width = Math.max(
      0,
      Math.min(
        (box.width - gap * (columns - 1)) / columns,
        ((box.height - gap * (rows - 1)) / rows) * RATIO,
      ),
    );
    const height = width / RATIO;
    const top = box.y + (box.height - rows * height - gap * (rows - 1)) / 2;
    const main = range(count).map((i) => {
      const row = Math.floor(i / columns);
      const inRow = Math.min(columns, count - row * columns);
      const left = box.x + (box.width - inRow * width - gap * (inRow - 1)) / 2;
      return {
        x: left + (i % columns) * (width + gap),
        y: top + row * (height + gap),
        width,
        height,
      };
    });
    return { main, side: [] };
  });
  return largest(all, box.width * fill)?.main ?? [];
};

// The large tiles in `columns`, with rows of small ones below that are exactly as wide.
const below = (large: number, small: number, columns: number, box: Rect, gap: number) => {
  const rows = Math.ceil(large / columns);
  const perRow = Math.min(MAX_SMALL, Math.max(MIN_SMALL, small));
  const smallRows = Math.ceil(small / perRow);
  // All heights follow from the total width.
  const heightAt = (width: number) => {
    const main = (width - gap * (columns - 1)) / columns / RATIO;
    const side = (width - gap * (perRow - 1)) / perRow / RATIO;
    return { main, side, total: rows * (main + gap) + smallRows * (side + gap) - gap };
  };
  const slope = (rows / columns + smallRows / perRow) / RATIO;
  const width = Math.min(box.width, (box.height - heightAt(0).total) / slope);
  const { main, side, total } = heightAt(width);
  const left = box.x + (box.width - width) / 2;
  const top = box.y + (box.height - total) / 2;
  const tile = (i: number, across: number, height: number, y: number): Rect => ({
    x: left + (i % across) * (height * RATIO + gap),
    y: y + Math.floor(i / across) * (height + gap),
    width: height * RATIO,
    height,
  });
  return {
    main: range(large).map((i) => tile(i, columns, main, top)),
    side: range(small).map((i) => tile(i, perRow, side, top + rows * (main + gap))),
  };
};

// The large tiles in `columns`, with one column of small ones beside them that is exactly as high.
const beside = (large: number, small: number, columns: number, box: Rect, gap: number) => {
  const rows = Math.ceil(large / columns);
  const perColumn = Math.max(MIN_SMALL, small);
  const widthAt = (height: number) => {
    const main = ((height - gap * (rows - 1)) / rows) * RATIO;
    const side = ((height - gap * (perColumn - 1)) / perColumn) * RATIO;
    return { main, side, total: columns * (main + gap) + side };
  };
  const slope = (columns / rows + 1 / perColumn) * RATIO;
  const height = Math.min(box.height, (box.width - widthAt(0).total) / slope);
  const { main, side, total } = widthAt(height);
  const left = box.x + (box.width - total) / 2;
  const top = box.y + (box.height - height) / 2;
  return {
    main: range(large).map((i) => ({
      x: left + (i % columns) * (main + gap),
      y: top + Math.floor(i / columns) * (main / RATIO + gap),
      width: main,
      height: main / RATIO,
    })),
    side: range(small).map((i) => ({
      x: left + columns * (main + gap),
      y: top + i * (side / RATIO + gap),
      width: side,
      height: side / RATIO,
    })),
  };
};

// Places camera tiles in a box. The large ones share most of it, with the others below or beside
// them along the same edges. Without large ones, or with only large ones, all have the same size.
export const arrange = (
  large: readonly boolean[],
  size: { width: number; height: number },
  gap: number,
  // The share of the width that the tiles should fill, even if they get smaller.
  fill = 0,
): Rect[] => {
  const box = { x: 0, y: 0, ...size };
  const count = large.filter(Boolean).length;
  const rest = large.length - count;
  if (count === 0 || rest === 0) return grid(large.length, box, gap, fill);
  const all = range(count)
    .flatMap((i) => [below, beside].map((place) => place(count, rest, i + 1, box, gap)))
    .filter((o) => o.side.every((r) => r.width > 0));
  const best = largest(all, box.width * fill);
  // Too small for that.
  if (!best) return grid(large.length, box, gap, fill);
  const { main, side } = best;
  const next = { main: main.values(), side: side.values() };
  return large.map((l) => (l ? next.main : next.side).next().value!);
};

// The height that the tiles take up in a box, without the empty space above and below them.
export const heightOf = (tiles: readonly Rect[]): number =>
  tiles.length === 0
    ? 0
    : Math.max(...tiles.map((r) => r.y + r.height)) - Math.min(...tiles.map((r) => r.y));
