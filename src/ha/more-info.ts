import type { HassEntityState, HomeAssistant } from "./hass";

// An element of ours that HA's dialog shows for `entity`, instead of HA's own content.
// It gets `hass`, `stateObj` and this object as `data.vitrine`.
export interface MoreInfoView<T = unknown> {
  tag: `vitrine-${string}`;
  entity: string;
  input: T;
}

// HA passes `data` on to the element that the dialog shows.
export interface MoreInfoData<T = unknown> {
  vitrine: MoreInfoView<T>;
}

export interface MoreInfoDetail {
  entityId: string;
  data?: MoreInfoData;
}

declare global {
  interface HTMLElementEventMap {
    "hass-more-info": CustomEvent<MoreInfoDetail>;
  }
}

// Opens HA's dialog for an entity, optionally with a view of ours in it.
export const moreInfo = (
  node: HTMLElement,
  entityId: string,
  view?: Omit<MoreInfoView, "entity">,
): void => {
  const detail: MoreInfoDetail = {
    entityId,
    ...(view && { data: { vitrine: { ...view, entity: entityId } } }),
  };
  node.dispatchEvent(new CustomEvent("hass-more-info", { detail, bubbles: true, composed: true }));
};

// Our views fire this when they can't render. HA's own content takes over.
export class MoreInfoFailedEvent extends Event {
  constructor() {
    super("vitrine-more-info-failed", { bubbles: true, composed: true });
  }
}

// HA's `more-info-content`, which picks the element for an entity.
interface Content extends HTMLElement {
  hass?: HomeAssistant;
  stateObj?: HassEntityState;
  data?: Partial<MoreInfoData>;
}

interface ContentClass {
  prototype: { willUpdate?: (this: Content, changed: unknown) => void };
}

// HA shows the element named by this attribute instead of its own.
const ATTRIBUTE = "custom_ui_more_info";

// The views that failed on this page.
const failed = new Set<string>();

// Exported for tests.
export const patch = (element: ContentClass): void => {
  const willUpdate = element.prototype.willUpdate;
  element.prototype.willUpdate = function (changed) {
    willUpdate?.call(this, changed);
    const state = this.stateObj;
    const view = this.data?.vitrine;
    // The dialog keeps `data` when the user moves on to another entity.
    if (!state || !view || view.entity !== state.entity_id) return;
    if (failed.has(view.tag) || ATTRIBUTE in state.attributes) return;
    this.stateObj = { ...state, attributes: { ...state.attributes, [ATTRIBUTE]: view.tag } };
  };
  window.addEventListener("vitrine-more-info-failed", (e) => {
    const content = e
      .composedPath()
      .find((n): n is Content => n instanceof HTMLElement && n.localName === "more-info-content");
    const tag = content?.data?.vitrine?.tag;
    if (!content?.stateObj || !tag) return;
    failed.add(tag);
    const { [ATTRIBUTE]: _, ...attributes } = content.stateObj.attributes;
    content.stateObj = { ...content.stateObj, attributes };
  });
};

// Lets HA's dialog show our views. HA has no official way to do this.
export const patchMoreInfo = (): void => {
  void customElements
    .whenDefined("more-info-content")
    .then((element) => patch(element as unknown as ContentClass));
};
