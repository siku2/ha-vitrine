import type { HomeAssistant } from "~/ha/hass";
import { fetchUploads } from "~/testing/uploads";
import strings from "./strings.json" with { type: "json" };

type Callback = (value: unknown, unsubscribe: () => void) => void;

// The event that Lit's context protocol asks for a value with.
interface ContextRequest extends Event {
  context: unknown;
  callback: Callback;
  subscribe?: boolean;
}

const AREA = { area_id: "outside", name: "Outside", floor_id: null };

// Like HA's, it returns a list when a value is a template.
const localize = (key: string, values: Record<string, unknown> = {}): unknown => {
  const text = (strings as Record<string, string>)[key] ?? "";
  // Every second part is a name.
  const parts = text.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? (values[part] ?? "") : part));
  return parts.some((part) => typeof part === "object") ? parts : parts.map(String).join("");
};

// The rest of the `hass` object, which only HA's own components use.
export const frontendHass = (hass: HomeAssistant) => ({
  ...hass,
  localize,
  fetchWithAuth: fetchUploads,
  language: hass.locale.language,
  loadBackendTranslation: async () => localize,
  loadFragmentTranslation: async () => localize,
  translationMetadata: { fragments: [], translations: {} },
  user: { is_admin: true },
  auth: { data: { hassUrl: "" } },
  areas: { [AREA.area_id]: AREA },
  floors: {},
  devices: Object.fromEntries(
    Object.entries(hass.devices).map(([id, d]) => [id, { ...d, area_id: AREA.area_id }]),
  ),
  config: { ...hass.config, components: ["stream"], state: "RUNNING" },
});

let contexts: Record<string, unknown> = {};
let lastConnection: object = {};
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
export const provideContexts = (hass: HomeAssistant, connection = lastConnection): void => {
  lastConnection = connection;
  const full = frontendHass(hass);
  const { auth, config, user } = full;
  const hassUrl = (path?: string) => hass.hassUrl(path);
  contexts = {
    hassApi: full,
    hassRegistries: full,
    states: full.states,
    entities: full.entities,
    devices: full.devices,
    areas: full.areas,
    floors: full.floors,
    narrowViewport: false,
    hassConnection: { connected: true, connection, hassUrl },
    hassConfig: { auth, config, user },
    hassFormatters: full,
    hassInternationalization: full,
  };
  for (const [callback, context] of subscribers)
    callback(contexts[context], () => subscribers.delete(callback));
};
