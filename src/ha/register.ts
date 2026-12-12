import { type StringKey, localize } from "~/i18n";
import type { ConfigForm } from "./form";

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

// The `<slug>` of every `card.<slug>.name` string. Each card type must have one.
type CardSlug = { [K in StringKey]: K extends `card.${infer S}.name` ? S : never }[StringKey];

// Every card comes with a config form or an editor element for HA's visual editor.
type CardClass = CustomElementConstructor &
  ({ getConfigForm(): ConfigForm } | { getConfigElement(): Promise<HTMLElement> });

const PREFIX = "vitrine-";
const SUFFIX = "-card";

export const registerCard = (type: `vitrine-${CardSlug}-card`, card: CardClass): void => {
  // Another copy of the bundle may already have defined the card.
  if (customElements.get(type)) return;
  customElements.define(type, card);
  const slug = type.slice(PREFIX.length, -SUFFIX.length) as CardSlug;
  window.customCards ??= [];
  // The card picker reads these when it opens, so they follow the current language.
  window.customCards.push({
    type,
    preview: true,
    get name() {
      return localize(`card.${slug}.name`);
    },
    get description() {
      return localize(`card.${slug}.description`);
    },
  });
};
