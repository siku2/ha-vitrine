import { html } from "lit";
import { type SelectorParams, cleared, filled } from "./field";

const input = (p: SelectorParams<unknown>) => (e: Event) =>
  p.change(cleared(p, (e.target as HTMLInputElement).value));

export const textSelector = (p: SelectorParams<{ multiline?: boolean; type?: string } | null>) =>
  filled(
    p,
    html`<input
      type=${p.config?.type ?? "text"}
      .value=${String(p.value ?? "")}
      @input=${input(p)}
    />`,
  );

// The placeholder is the icon of the entity in the `icon_entity` context, like HA's icon picker.
export const iconSelector = (p: SelectorParams<{ placeholder?: string } | null>) => {
  const entity = p.context?.icon_entity;
  const stateObj = typeof entity === "string" ? p.hass.states[entity] : undefined;
  const value = typeof p.value === "string" ? p.value : "";
  const placeholder = p.config?.placeholder ?? stateObj?.attributes.icon ?? "";
  const prefix = value
    ? html`<ha-icon .icon=${value}></ha-icon>`
    : stateObj
      ? html`<ha-state-icon .stateObj=${stateObj}></ha-state-icon>`
      : html`<ha-icon icon="mdi:emoticon-outline"></ha-icon>`;
  return filled(p, html`<input .value=${value} placeholder=${placeholder} @input=${input(p)} />`, {
    prefix,
  });
};
