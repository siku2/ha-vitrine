import { html } from "lit";
import type { HomeAssistant } from "~/ha/hass";

// HA's more-info pages, shown inside the dialog like more-info does.
export type View =
  | { type: "settings" | "related" | "details" | "add_to" }
  | { type: "child"; tag: string; title?: string; params?: unknown; headerTag?: string };

// What HA's settings fire to open a sub page, from `ha-more-info-dialog`.
export interface ChildView {
  viewTag: string;
  viewTitle?: string;
  viewImport?: () => Promise<unknown>;
  viewParams?: unknown;
  viewHeaderTag?: string;
  viewHeaderImport?: () => Promise<unknown>;
}

export const childView = (c: ChildView): View => {
  void c.viewImport?.();
  void c.viewHeaderImport?.();
  return {
    type: "child",
    tag: c.viewTag,
    title: c.viewTitle,
    params: c.viewParams,
    headerTag: c.viewHeaderTag,
  };
};

export const viewTitle = (hass: HomeAssistant, views: readonly View[]): string | undefined => {
  const top = views.at(-1);
  if (!top) return undefined;
  if (top.type === "child")
    return top.title ?? hass.localize("ui.dialogs.more_info_control.settings");
  if (top.type === "add_to") return hass.localize("ui.dialogs.more_info_control.add_to.item");
  return hass.localize(`ui.dialogs.more_info_control.${top.type}`);
};

type Dynamic = HTMLElement & { hass?: HomeAssistant; entry?: unknown; params?: unknown };

const contents = new WeakMap<View, Dynamic>();
const headers = new WeakMap<View, Dynamic>();

// Child views and their header actions come as tag names.
const element = (
  cache: WeakMap<View, Dynamic>,
  view: View & { type: "child" },
  tag: string,
  props: { hass: HomeAssistant; entry: unknown },
): Dynamic => {
  let el = cache.get(view);
  if (!el) {
    el = document.createElement(tag) as Dynamic;
    cache.set(view, el);
  }
  el.hass = props.hass;
  el.entry = props.entry;
  el.params = view.params;
  return el;
};

export const viewHeader = (view: View | undefined, hass: HomeAssistant, entry: unknown) => {
  if (view?.type !== "child" || !view.headerTag) return undefined;
  const el = element(headers, view, view.headerTag, { hass, entry });
  el.slot = "headerActionItems";
  return el;
};

export const renderView = (
  view: View,
  hass: HomeAssistant,
  entity: string,
  entry: unknown,
  yaml: boolean,
  back: () => void,
) => {
  switch (view.type) {
    case "settings":
      return html`<ha-more-info-settings
        .hass=${hass}
        .entityId=${entity}
        .entry=${entry}
      ></ha-more-info-settings>`;
    case "related":
      return html`<ha-more-info-related
        .hass=${hass}
        .entry=${entry}
        .params=${{ entityId: entity }}
      ></ha-more-info-related>`;
    case "details":
      return html`<ha-more-info-details
        .hass=${hass}
        .entry=${entry}
        .params=${{ entityId: entity }}
        .yamlMode=${yaml}
      ></ha-more-info-details>`;
    case "add_to":
      return html`<ha-more-info-add-to
        .entityId=${entity}
        @add-to-action-selected=${back}
      ></ha-more-info-add-to>`;
    case "child":
      return element(contents, view, view.tag, { hass, entry });
  }
};
