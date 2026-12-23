import { moreInfo } from "~/ha/actions";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import type { FootageSource } from "./footage";
import { FAILED_EVENT, VIEW_TAG } from "./view";

export interface MoreInfoData {
  vitrineCamera: FootageSource;
}

// HA's `more-info-content`, which picks the element for an entity.
interface Content extends HTMLElement {
  hass?: HomeAssistant;
  stateObj?: HassEntityState;
  data?: Partial<MoreInfoData>;
}

interface Patchable {
  prototype: { willUpdate?: (this: Content, changed: unknown) => void };
}

// HA shows the element named by this attribute instead of its own.
const ATTRIBUTE = "custom_ui_more_info";

let broken = false;

export const openCamera = (node: HTMLElement, entity: string, source: FootageSource): void =>
  moreInfo(node, entity, { vitrineCamera: source } satisfies MoreInfoData);

const shown = (content: Content, entity: string): boolean =>
  !broken &&
  !!content.data?.vitrineCamera &&
  content.hass?.entities[entity]?.platform === "unifiprotect";

const patch = (element: Patchable): void => {
  const willUpdate = element.prototype.willUpdate;
  element.prototype.willUpdate = function (changed) {
    willUpdate?.call(this, changed);
    const state = this.stateObj;
    if (!state || ATTRIBUTE in state.attributes || !shown(this, state.entity_id)) return;
    this.stateObj = { ...state, attributes: { ...state.attributes, [ATTRIBUTE]: VIEW_TAG } };
  };
  // HA's own player takes over when ours can't render.
  window.addEventListener(FAILED_EVENT, (e) => {
    broken = true;
    const content = e
      .composedPath()
      .find((n): n is Content => n instanceof HTMLElement && n.localName === "more-info-content");
    if (!content?.stateObj) return;
    const { [ATTRIBUTE]: _, ...attributes } = content.stateObj.attributes;
    content.stateObj = { ...content.stateObj, attributes };
  });
};

export const patchMoreInfo = (): void => {
  void customElements
    .whenDefined("more-info-content")
    .then((element) => patch(element as unknown as Patchable));
};
