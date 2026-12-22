// A view of HA's more-info dialog, like its settings.
export type MoreInfoView = "info" | "settings" | "related" | "details" | "add_to";

export const moreInfo = (node: HTMLElement, entityId: string, view?: MoreInfoView): void => {
  node.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId, view },
      bubbles: true,
      composed: true,
    }),
  );
};

export const navigate = (path: string): void => {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
};

export const notify = (node: HTMLElement, message: string): void => {
  node.dispatchEvent(
    new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }),
  );
};
