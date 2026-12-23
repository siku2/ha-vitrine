import type { HomeAssistant } from "~/ha/hass";

type Callback = (value: unknown, unsubscribe: () => void) => void;

// The event that Lit's context protocol asks for a value with.
interface ContextRequest extends Event {
  context: unknown;
  callback: Callback;
  subscribe?: boolean;
}

// The strings that HA's player shows.
const STRINGS: Record<string, string> = {
  "ui.components.web-rtc-player.start_failed": "Failed to start the WebRTC stream: {message}",
  "ui.components.web-rtc-player.no_connection": "Could not connect the WebRTC stream.",
};

const localize = (key: string, values: Record<string, string> = {}): string =>
  (STRINGS[key] ?? key).replaceAll(/\{(\w+)\}/g, (_, name: string) => values[name] ?? "");

let contexts: Record<string, unknown> = {};
const subscribers = new Map<Callback, string>();

document.addEventListener("context-request", (e) => {
  const { context, callback, subscribe } = e as ContextRequest;
  if (typeof context !== "string" || !(context in contexts)) return;
  e.stopPropagation();
  const unsubscribe = () => subscribers.delete(callback);
  if (subscribe) subscribers.set(callback, context);
  callback(contexts[context], unsubscribe);
});

// HA's own components get their data from contexts of the page instead of a `hass` property.
export const provideContexts = (hass: HomeAssistant, connection: object): void => {
  const { locale } = hass;
  const hassUrl = (path?: string) => hass.hassUrl(path);
  contexts = {
    hassApi: hass,
    hassConnection: { connected: true, connection, hassUrl },
    hassConfig: { auth: {}, config: { components: ["stream"], state: "RUNNING" } },
    hassFormatters: hass,
    hassInternationalization: { localize, locale, language: locale.language },
  };
  for (const [callback, context] of subscribers)
    callback(contexts[context], () => subscribers.delete(callback));
};
