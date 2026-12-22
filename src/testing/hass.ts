import type { EnergyPrefs } from "~/ha/energy";
import type { HassEntityState, HomeAssistant, ValuePart } from "~/ha/hass";
import type { Sample } from "~/ha/history";
import type { HaStringKey } from "~/ha/strings";

// The few HA frontend strings that the cards use.
const HA_STRINGS: Record<string, Record<HaStringKey, string>> = {
  en: {
    "state.default.unknown": "Unknown",
    "state.default.unavailable": "Unavailable",
    "ui.common.menu": "Menu",
    "ui.dialogs.more_info_control.settings": "Settings",
    "ui.dialogs.more_info_control.back_to_info": "Back to info",
    "ui.dialogs.more_info_control.toggle_yaml_mode": "Toggle YAML mode",
    "ui.dialogs.more_info_control.related": "Related",
    "ui.dialogs.more_info_control.details": "Details",
    "ui.dialogs.more_info_control.device_info": "Device info",
    "ui.dialogs.more_info_control.service_info": "Service info",
    "ui.dialogs.more_info_control.add_to.item": "Add to...",
    "ui.dialogs.more_info_control.camera.download_snapshot": "Download snapshot",
    "ui.dialogs.more_info_control.camera.failed_to_download": "Failed to download snapshot.",
  },
  de: {
    "state.default.unknown": "Unbekannt",
    "state.default.unavailable": "Nicht verfügbar",
    "ui.common.menu": "Menü",
    "ui.dialogs.more_info_control.settings": "Einstellungen",
    "ui.dialogs.more_info_control.back_to_info": "Zurück",
    "ui.dialogs.more_info_control.toggle_yaml_mode": "YAML-Modus umschalten",
    "ui.dialogs.more_info_control.related": "Zugehörig",
    "ui.dialogs.more_info_control.details": "Details",
    "ui.dialogs.more_info_control.device_info": "Geräteinfo",
    "ui.dialogs.more_info_control.service_info": "Dienstinfo",
    "ui.dialogs.more_info_control.add_to.item": "Hinzufügen zu...",
    "ui.dialogs.more_info_control.camera.download_snapshot": "Schnappschuss herunterladen",
    "ui.dialogs.more_info_control.camera.failed_to_download":
      "Schnappschuss konnte nicht heruntergeladen werden.",
  },
};

// A simple stand-in for HA's state formatting. Only English leaves out the space before "%".
const formatParts = (
  language: string,
  stateObj: HassEntityState,
  state = stateObj.state,
): ValuePart[] => {
  const digits = state.split(".")[1]?.length ?? 0;
  const format = new Intl.NumberFormat(language, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  const value: ValuePart = { type: "value", value: format.format(Number(state)) };
  const unit = stateObj.attributes.unit_of_measurement;
  if (!unit) return [value];
  const gap: ValuePart[] =
    unit === "%" && language === "en" ? [] : [{ type: "literal", value: " " }];
  return [value, ...gap, { type: "unit", value: unit }];
};

// Auckland, to match the time zone.
export const PLACE = { latitude: -36.85, longitude: 174.76 };

// Attributes that HA shows in degrees.
const DEGREES = new Set(["azimuth", "elevation"]);

// The length of each statistics period.
const PERIOD_MS: Record<string, number> = { "5minute": 300_000, hour: 3_600_000 };

export interface FakeEntity {
  id: string;
  state: string;
  name?: string;
  unit?: string;
  deviceClass?: string;
  stateClass?: string;
  icon?: string;
  device?: string;
  category?: "diagnostic" | "config";
  attributes?: Record<string, unknown>;
  // Recorded values, oldest first. Served as both statistics and history.
  samples?: readonly Sample[];
}

export interface FakeHassOptions {
  language: string;
  entities?: readonly FakeEntity[];
  // Device names by ID.
  devices?: Readonly<Record<string, string>>;
  // Without them, HA answers that the energy dashboard isn't set up.
  energy?: EnergyPrefs;
}

const state = (e: FakeEntity): HassEntityState => ({
  entity_id: e.id,
  state: e.state,
  attributes: {
    ...(e.name && { friendly_name: e.name }),
    ...(e.unit && { unit_of_measurement: e.unit }),
    ...(e.deviceClass && { device_class: e.deviceClass }),
    ...(e.stateClass && { state_class: e.stateClass }),
    ...(e.icon && { icon: e.icon }),
    ...e.attributes,
  },
  last_changed: "",
  last_updated: "",
  context: { id: "", parent_id: null, user_id: null },
});

// A `hass` object built from plain data, for stories and tests.
export const fakeHass = ({
  language,
  entities = [],
  devices = {},
  energy,
}: FakeHassOptions): HomeAssistant => {
  const byId = new Map(entities.map((e) => [e.id, e]));
  // Like HA's history, `withStart` adds the last value before `start` at `start`.
  const samples = (ids: unknown, start: unknown, end: unknown, withStart = false) => {
    const from = Temporal.Instant.from(start as string).epochMilliseconds;
    const to = end ? Temporal.Instant.from(end as string).epochMilliseconds : Infinity;
    return (ids as string[]).map((id) => {
      const all = byId.get(id)?.samples ?? [];
      const before = withStart ? all.filter(([t]) => t < from).at(-1) : undefined;
      const inside = all.filter(([t]) => t >= from && t <= to);
      return [id, before ? [[from, before[1]] as const, ...inside] : inside] as const;
    });
  };
  const answer = (msg: { type: string; [key: string]: unknown }): unknown => {
    switch (msg.type) {
      case "energy/get_prefs":
        if (!energy) throw { code: "not_found", message: "No prefs" };
        return energy;
      case "recorder/statistics_during_period":
        return Object.fromEntries(
          samples(msg.statistic_ids, msg.start_time, msg.end_time).map(([id, s]) => [
            id,
            s.map(([t, v]) => ({
              start: t,
              end: t + PERIOD_MS[String(msg.period)]!,
              mean: v,
              max: v,
            })),
          ]),
        );
      case "history/history_during_period":
        return Object.fromEntries(
          samples(msg.entity_ids, msg.start_time, msg.end_time, true).map(([id, s]) => [
            id,
            // HA's times have microseconds.
            s.map(([t, v]) => ({ s: String(v), lu: (t + 0.1234) / 1000 })),
          ]),
        );
      default:
        throw { code: "unknown_command", message: `The fake HA has no "${msg.type}" command` };
    }
  };
  return {
    locale: { language, time_zone: "local", time_format: "language" },
    config: { time_zone: "Pacific/Auckland", latitude: PLACE.latitude, longitude: PLACE.longitude },
    formatEntityStateToParts: (stateObj, state) => formatParts(language, stateObj, state),
    formatEntityAttributeValue: (stateObj, attribute, value) => {
      const v = value ?? stateObj.attributes[attribute];
      if (typeof v !== "number") return String(v);
      const text = new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(v);
      return DEGREES.has(attribute) ? `${text}°` : text;
    },
    formatEntityState: (stateObj, state) =>
      formatParts(language, stateObj, state)
        .map((p) => p.value)
        .join(""),
    formatEntityName: (stateObj, name) => {
      if (typeof name === "string") return name;
      if (name?.type === "area" || name?.type === "floor" || name?.type === "parent_device") {
        return "";
      }
      if (name?.type === "device") {
        const device = byId.get(stateObj.entity_id)?.device;
        return device ? (devices[device] ?? "") : "";
      }
      return stateObj.attributes.friendly_name ?? stateObj.entity_id;
    },
    localize: (key) => (HA_STRINGS[language] ?? HA_STRINGS.en!)[key],
    states: Object.fromEntries(entities.map((e) => [e.id, state(e)])),
    entities: Object.fromEntries(
      entities.map((e) => [
        e.id,
        { entity_id: e.id, device_id: e.device ?? null, entity_category: e.category ?? null },
      ]),
    ),
    devices: Object.fromEntries(Object.entries(devices).map(([id, name]) => [id, { id, name }])),
    callWS: async <T>(msg: { type: string; [key: string]: unknown }) => answer(msg) as T,
    user: { is_admin: true },
    callApiRaw: async () => new Response(null, { status: 404 }),
    hassUrl: (path = "") => path,
  };
};
