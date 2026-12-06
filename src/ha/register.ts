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

// Another copy of the bundle may already have defined the element.
export const registerElement = (name: string, element: CustomElementConstructor): boolean => {
  if (customElements.get(name)) return false;
  customElements.define(name, element);
  return true;
};

export const registerCard = (type: string, element: CustomElementConstructor, entry: Omit<CustomCardEntry, "type">) => {
  if (!registerElement(type, element)) return;
  window.customCards ??= [];
  window.customCards.push({ type, ...entry });
};
