import { expect, test } from "vitest";
import type { HassEntityState } from "./hass";
import { type MoreInfoData, MoreInfoFailedEvent, patch } from "./more-info";

const ATTRIBUTE = "custom_ui_more_info";

class Content extends HTMLElement {
  stateObj?: HassEntityState;
  data?: MoreInfoData;
  willUpdate(_changed: unknown): void {}
}
customElements.define("more-info-content", Content);
patch(Content as never);

const content = (entity: string, data?: MoreInfoData): Content => {
  const el = new Content();
  document.body.append(el);
  el.stateObj = { entity_id: entity, state: "on", attributes: {} } as unknown as HassEntityState;
  el.data = data;
  el.willUpdate(undefined);
  return el;
};

const data = (tag: `vitrine-${string}`): MoreInfoData => ({
  vitrine: { tag, entity: "camera.garden", input: undefined },
});

test("shows our view only for the entity it was opened for", () => {
  const view = data("vitrine-a");
  expect(content("camera.garden", view).stateObj?.attributes[ATTRIBUTE]).toBe("vitrine-a");
  expect(content("switch.garden_led", view).stateObj?.attributes).toEqual({});
  expect(content("camera.garden").stateObj?.attributes).toEqual({});
});

test("goes back to HA's own content after a view fails", () => {
  const el = content("camera.garden", data("vitrine-b"));
  const view = document.createElement("div");
  el.append(view);
  view.dispatchEvent(new MoreInfoFailedEvent());
  el.willUpdate(undefined);
  expect(el.stateObj?.attributes).toEqual({});
  expect(content("camera.garden", data("vitrine-a")).stateObj?.attributes[ATTRIBUTE]).toBe(
    "vitrine-a",
  );
});
