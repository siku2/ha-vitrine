interface CustomCardEntry {
  type: string;
  name: string;
  description?: string;
  preview?: boolean;
}

declare global {
  interface Window {
    customCards?: CustomCardEntry[];
  }
}

export const registerCard = (type: string, element: CustomElementConstructor, entry: Omit<CustomCardEntry, "type">) => {
  if (customElements.get(type)) return;
  customElements.define(type, element);
  window.customCards ??= [];
  window.customCards.push({ type, ...entry });
};
