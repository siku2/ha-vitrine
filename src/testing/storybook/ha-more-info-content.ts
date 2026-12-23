import { LitElement, nothing } from "lit";
import { html, unsafeStatic } from "lit/static-html.js";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import type { MoreInfoData } from "~/ha/more-info";

// Picks what HA's dialog shows for an entity, like HA. HA's own content is only a placeholder.
class HaMoreInfoContent extends LitElement {
  static properties = {
    hass: { attribute: false },
    stateObj: { attribute: false },
    data: { attribute: false },
  };
  declare hass?: HomeAssistant;
  declare stateObj?: HassEntityState;
  declare data?: MoreInfoData;

  protected createRenderRoot() {
    return this;
  }

  protected render() {
    const { hass, stateObj, data } = this;
    if (!hass || !stateObj) return nothing;
    const tag = stateObj.attributes.custom_ui_more_info;
    if (typeof tag !== "string")
      return html`<div style="height: 480px; padding: var(--ha-space-6)">
        Home Assistant shows its own content here.
      </div>`;
    const element = unsafeStatic(tag);
    return html`<${element} .hass=${hass} .stateObj=${stateObj} .data=${data}></${element}>`;
  }
}

customElements.define("more-info-content", HaMoreInfoContent);
