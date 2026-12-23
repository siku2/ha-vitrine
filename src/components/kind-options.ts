import { html } from "lit";
import { DETECTION_KINDS, type DetectionKind, KIND_ICONS, type Session } from "~/design/footage";
import { localize as t } from "~/i18n";
import type { FilterOption } from "./filter-menu";

// The kinds of events in `all`, for a filter menu. Selected kinds always show, or the user
// couldn't turn them off.
export const kindOptions = (
  all: readonly Session[],
  selected: ReadonlySet<DetectionKind>,
): FilterOption<DetectionKind>[] => {
  const kinds = new Set([...all.flatMap((s) => s.kinds), ...selected]);
  return DETECTION_KINDS.filter((k) => kinds.has(k)).map((value) => ({
    value,
    label: t(`detection.${value}`),
    icon: html`<ha-icon slot="icon" .icon=${KIND_ICONS[value]}></ha-icon>`,
  }));
};

// Always the same function, or the menu would render with every frame.
export const countEvents = (count: number): string => t("some_events", { count });
