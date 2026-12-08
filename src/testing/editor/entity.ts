import { html, nothing } from "lit";
import type { HassEntity, HomeAssistant } from "~/ha/hass";
import { type SelectorParams, cleared, dropdownArrow, filled } from "./field";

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

const matchesOne = (e: HassEntity, f: EntityFilter): boolean => {
  const domains = list(f.domain);
  const classes = list(f.device_class);
  return (
    (domains.length === 0 || domains.includes(e.entity_id.split(".")[0]!)) &&
    (classes.length === 0 || classes.includes(String(e.attributes.device_class)))
  );
};

// Like HA, an entity matches if it passes any of the filters.
const matches = (e: HassEntity, filters: EntityFilter[]): boolean =>
  filters.length === 0 || filters.some((f) => matchesOne(e, f));

const entityName = (hass: HomeAssistant, id: string): string => {
  const name = hass.states[id]?.attributes.friendly_name;
  return name ? `${name} (${id})` : id;
};

const options = (current: string, items: { value: string; label: string }[], required: boolean) => {
  const known = items.some((i) => i.value === current);
  return html`
    ${required && current ? nothing : html`<option value="" ?selected=${!current}></option>`}
    ${current && !known ? html`<option value=${current} selected>${current}</option>` : nothing}
    ${items.map((i) => html`<option value=${i.value} ?selected=${i.value === current}>${i.label}</option>`)}
  `;
};

const selectChange = (p: SelectorParams<unknown>) => (e: Event) =>
  p.change(cleared(p, (e.target as HTMLSelectElement).value));

export const entitySelector = (p: SelectorParams<EntityConfig | null>) => {
  const filters = [
    ...list(p.config?.filter),
    ...(p.config?.domain || p.config?.device_class ? [p.config] : []),
  ];
  const current = typeof p.value === "string" ? p.value : "";
  const items = Object.values(p.hass.states)
    .filter((e): e is HassEntity => !!e && matches(e, filters))
    .map((e) => ({ value: e.entity_id, label: entityName(p.hass, e.entity_id) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const stateObj = p.hass.states[current];
  return filled(
    p,
    html`<select @change=${selectChange(p)}>
        ${options(current, items, p.required)}</select
      >${dropdownArrow}`,
    {
      prefix: html`<ha-state-icon
        .stateObj=${stateObj}
        .icon=${stateObj ? undefined : "mdi:shape"}
      ></ha-state-icon>`,
    },
  );
};

export const deviceSelector = (p: SelectorParams<DeviceConfig | null>) => {
  const filters = list(p.config?.entity);
  const current = typeof p.value === "string" ? p.value : "";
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
  return filled(
    p,
    html`<select @change=${selectChange(p)}>
        ${options(current, items, p.required)}</select
      >${dropdownArrow}`,
    { prefix: html`<ha-icon icon="mdi:devices"></ha-icon>` },
  );
};

// How HA shows an entity or device value in a list, like an object selector row.
export const formatEntity = (hass: HomeAssistant, id: string): string =>
  hass.states[id]?.attributes.friendly_name ?? id;

export const formatDevice = (hass: HomeAssistant, id: string): string => {
  const d = hass.devices[id];
  return d?.name_by_user ?? d?.name ?? id;
};
