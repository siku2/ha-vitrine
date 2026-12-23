// `data` reaches the element that the dialog shows.
export const moreInfo = (node: HTMLElement, entityId: string, data?: object): void => {
  node.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId, data },
      bubbles: true,
      composed: true,
    }),
  );
};
