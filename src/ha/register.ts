import { type StringKey, translate } from "../design/i18n";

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

type CardKey = { [K in StringKey]: K extends `card.${infer C}.name` ? C : never }[StringKey];

export interface CardDefinition {
  type: `vitrine-${string}-card`;
  card: CustomElementConstructor;
  editor: CustomElementConstructor;
  // Picks the `card.<key>.name` and `card.<key>.description` strings.
  strings: CardKey;
  preview?: boolean;
}

// HA sets the page language to the user's language.
const pageLanguage = (): string => document.documentElement.lang || navigator.language;

// Another copy of the bundle may already have defined the element.
export const registerElement = (name: string, element: CustomElementConstructor): boolean => {
  if (customElements.get(name)) return false;
  customElements.define(name, element);
  return true;
};

// Every card comes with its editor, registered as `<type>-editor`.
export const registerCard = ({ type, card, editor, strings, preview }: CardDefinition): void => {
  const editorType = `${type}-editor`;
  Object.assign(card, { getConfigElement: () => document.createElement(editorType) });
  registerElement(editorType, editor);
  if (!registerElement(type, card)) return;
  window.customCards ??= [];
  // The card picker reads these when it opens, so they follow the current language.
  window.customCards.push({
    type,
    preview,
    get name() {
      return translate(pageLanguage(), `card.${strings}.name`);
    },
    get description() {
      return translate(pageLanguage(), `card.${strings}.description`);
    },
  });
};
