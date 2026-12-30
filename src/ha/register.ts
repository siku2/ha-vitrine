import { type StringKey, localize } from "~/i18n";
import type { ConfigForm } from "./form";
import type { HomeAssistant } from "./hass";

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

// What HA calls and sets on every card, from `LovelaceCard` and `hui-card` in HA's frontend.
// A card can't use these names for fields of its own, not even private ones.
interface LovelaceCard extends HTMLElement {
  hass?: HomeAssistant;
  layout?: string;
  preview?: boolean;
  editMode?: boolean;
  isPanel?: boolean;
  connectedWhileHidden?: boolean;
  setConfig(config: unknown): void;
  getCardSize(): number | Promise<number>;
  getGridOptions?(): object;
}

// Every card comes with a config form or an editor element for HA's visual editor.
type CardClass = (new () => LovelaceCard) &
  ({ getConfigForm(): ConfigForm } | { getConfigElement(): HTMLElement });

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
