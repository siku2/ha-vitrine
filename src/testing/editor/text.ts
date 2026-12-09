import { html } from "lit";
import { type SelectorParams, cleared, filled } from "./field";

const input = (p: SelectorParams<unknown>) => (e: Event) =>
  p.change(cleared(p, (e.target as HTMLInputElement).value));

export const textSelector = (p: SelectorParams<{ type?: string } | null>) =>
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

// HA's image selector uploads a picture and stores its URL. The mock only takes a URL.
export const imageSelector = (p: SelectorParams<unknown>) => {
  const value = typeof p.value === "string" ? p.value : "";
  const prefix = value
    ? html`<img class="thumb" src=${value} alt="" />`
    : html`<ha-icon icon="mdi:image-outline"></ha-icon>`;
  return filled(p, html`<input type="url" .value=${value} @input=${input(p)} />`, { prefix });
};
