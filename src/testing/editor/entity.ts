import { html } from "lit";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import { type SelectorParams, dropdown } from "./field";

interface EntityFilter {
  domain?: string | string[];
  device_class?: string | string[];
}

interface EntityConfig extends EntityFilter {
  filter?: EntityFilter | EntityFilter[];
}

interface DeviceConfig {
  entity?: EntityFilter | EntityFilter[];
}

const list = <T>(v: T | T[] | undefined): T[] =>
  v === undefined ? [] : Array.isArray(v) ? v : [v];

const matchesOne = (e: HassEntityState, f: EntityFilter): boolean => {
  const domains = list(f.domain);
  const classes = list(f.device_class);
  return (
    (domains.length === 0 || domains.includes(e.entity_id.split(".")[0]!)) &&
    (classes.length === 0 || classes.includes(String(e.attributes.device_class)))
  );
};

// Like HA, an entity matches if it passes any of the filters.
const matches = (e: HassEntityState, filters: EntityFilter[]): boolean =>
  filters.length === 0 || filters.some((f) => matchesOne(e, f));

const entityName = (hass: HomeAssistant, id: string): string => {
  const name = hass.states[id]?.attributes.friendly_name;
  return name ? `${name} (${id})` : id;
};

export const entitySelector = (p: SelectorParams<EntityConfig | null>) => {
  const filters = [
    ...list(p.config?.filter),
    ...(p.config?.domain || p.config?.device_class ? [p.config] : []),
  ];
  const items = Object.values(p.hass.states)
    .filter((e): e is HassEntityState => !!e && matches(e, filters))
    .map((e) => ({ value: e.entity_id, label: entityName(p.hass, e.entity_id) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const stateObj = typeof p.value === "string" ? p.hass.states[p.value] : undefined;
  return dropdown(p, items, {
    prefix: html`<ha-state-icon
      .stateObj=${stateObj}
      .icon=${stateObj ? undefined : "mdi:shape"}
    ></ha-state-icon>`,
  });
};

export const deviceSelector = (p: SelectorParams<DeviceConfig | null>) => {
  const filters = list(p.config?.entity);
  const withEntity = new Set(
    Object.values(p.hass.entities)
      .filter(
        (r) =>
          r?.device_id &&
          p.hass.states[r.entity_id] &&
          matches(p.hass.states[r.entity_id]!, filters),
      )
      .map((r) => r!.device_id),
  );
  const items = Object.values(p.hass.devices)
    .filter((d) => d && withEntity.has(d.id))
    .map((d) => ({ value: d!.id, label: d!.name_by_user ?? d!.name ?? d!.id }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return dropdown(p, items, { prefix: html`<ha-icon icon="mdi:devices"></ha-icon>` });
};

// How HA shows an entity or device value in a list, like an object selector row.
export const entityLabel = (hass: HomeAssistant, id: string): string =>
  hass.states[id]?.attributes.friendly_name ?? id;

export const deviceLabel = (hass: HomeAssistant, id: string): string => {
  const d = hass.devices[id];
  return d?.name_by_user ?? d?.name ?? id;
};
