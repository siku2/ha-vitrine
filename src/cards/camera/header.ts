import { css, html, nothing } from "lit";
import { navigate, notify } from "~/ha/actions";
import type { HomeAssistant } from "~/ha/hass";
import { type View, viewHeader, viewTitle } from "./views";

const SEPARATOR = " ▸ ";

export interface HeaderOptions {
  hass: HomeAssistant;
  entity: string;
  entry: unknown;
  views: readonly View[];
  yaml: boolean;
  open: (view: View) => void;
  back: () => void;
  close: () => void;
  toggleYaml: () => void;
}

// The parts of HA's more-info header for a camera, as children of `ha-adaptive-dialog`.
export const renderHeader = (host: HTMLElement, o: HeaderOptions) => {
  const { hass, entity } = o;
  const st = hass.states[entity];
  const name = st ? hass.formatEntityName(st, { type: "entity" }) : entity;
  const area = st ? hass.formatEntityName(st, { type: "area" }) : "";
  const device = st ? hass.formatEntityName(st, { type: "device" }) : "";
  const subpage = viewTitle(hass, o.views);
  const breadcrumb = [area, device === name ? "" : device, subpage ? name : ""]
    .filter(Boolean)
    .join(SEPARATOR);
  const title = subpage ?? name;
  const admin = hass.user?.is_admin ?? false;
  const deviceId = hass.entities[entity]?.device_id;
  const deviceType = (deviceId && hass.devices[deviceId]?.entry_type) || "device";
  const view = (type: "settings" | "related" | "details" | "add_to") => o.open({ type });

  const select = (e: CustomEvent<{ item: { value: string } }>) => {
    const action = e.detail.item.value;
    if (action === "download") void download(host, hass, entity);
    else if (action === "device" && deviceId) {
      navigate(`/config/devices/device/${deviceId}`);
      o.close();
    } else view(action as "settings" | "related" | "details" | "add_to");
  };

  const item = (value: string, icon: string, label: string, disabled = false) =>
    html`<ha-dropdown-item value=${value} .disabled=${disabled}>
      <ha-icon slot="icon" icon=${icon}></ha-icon>${label}
    </ha-dropdown-item>`;

  const titleSlot = html`<span slot="headerTitle" class="title">
    ${
      breadcrumb
        ? admin
          ? html`<button class="breadcrumb" @click=${() => view("related")}>${breadcrumb}</button>`
          : html`<p class="breadcrumb">${breadcrumb}</p>`
        : nothing
    }
    <p class="main">${title}</p>
  </span>`;

  if (o.views.length > 0) {
    const top = o.views.at(-1);
    return html`<ha-icon-button-prev
        slot="headerNavigationIcon"
        .label=${hass.localize("ui.dialogs.more_info_control.back_to_info")}
        @click=${o.back}
      ></ha-icon-button-prev>
      ${titleSlot}
      ${
        top?.type === "details"
          ? html`<ha-icon-button
              slot="headerActionItems"
              .label=${hass.localize("ui.dialogs.more_info_control.toggle_yaml_mode")}
              @click=${o.toggleYaml}
            >
              <ha-icon icon="mdi:code-braces"></ha-icon>
            </ha-icon-button>`
          : (viewHeader(top, hass, o.entry) ?? nothing)
      }`;
  }

  return html`${titleSlot}
    ${
      admin
        ? html`<ha-icon-button
            slot="headerActionItems"
            .label=${hass.localize("ui.dialogs.more_info_control.settings")}
            @click=${() => view("settings")}
          >
            <ha-icon icon="mdi:cog-outline"></ha-icon>
          </ha-icon-button>`
        : nothing
    }
    <ha-dropdown
      slot="headerActionItems"
      placement="bottom-end"
      @wa-select=${select}
      @closed=${(e: Event) => e.stopPropagation()}
    >
      <ha-icon-button slot="trigger" .label=${hass.localize("ui.common.menu")}>
        <ha-icon icon="mdi:dots-vertical"></ha-icon>
      </ha-icon-button>
      ${item(
        "download",
        "mdi:download",
        hass.localize("ui.dialogs.more_info_control.camera.download_snapshot"),
        st?.state === "unavailable",
      )}
      ${
        admin
          ? html`<wa-divider></wa-divider>
              ${item("add_to", "mdi:plus-box-multiple-outline", hass.localize("ui.dialogs.more_info_control.add_to.item"))}
              <wa-divider></wa-divider>
              ${
                deviceId
                  ? item(
                      "device",
                      deviceType === "service" ? "mdi:transit-connection-variant" : "mdi:devices",
                      hass.localize(`ui.dialogs.more_info_control.${deviceType}_info`),
                    )
                  : nothing
              }
              ${item("related", "mdi:link-variant", hass.localize("ui.dialogs.more_info_control.related"))}
              ${item("details", "mdi:information-outline", hass.localize("ui.dialogs.more_info_control.details"))}`
          : nothing
      }
    </ha-dropdown>`;
};

const download = async (host: HTMLElement, hass: HomeAssistant, entity: string) => {
  try {
    const response = await hass.callApiRaw("GET", `camera_proxy/${entity}`);
    if (!response.ok) throw new Error(response.statusText);
    const ext = response.headers.get("content-type") === "image/png" ? "png" : "jpg";
    const time = Temporal.Now.plainDateTimeISO().toString({ smallestUnit: "second" });
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = url;
    link.download = `snapshot_${entity.replace(".", "_")}_${time}.${ext}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url));
  } catch {
    notify(host, hass.localize("ui.dialogs.more_info_control.camera.failed_to_download"));
  }
};

// Copied from HA's `ha-more-info-dialog`.
export const headerStyles = css`
  .title {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 0 0 calc(var(--ha-space-2) * -1) 0;
  }
  .title p {
    margin: 0;
    min-width: 0;
    width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  .title .main {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-xl);
    line-height: var(--ha-line-height-condensed);
  }
  .title .breadcrumb {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-m);
    font-family: var(--ha-font-family-heading, inherit);
    line-height: 16px;
    padding: var(--ha-space-1);
    margin: calc(var(--ha-space-1) * -1);
    margin-top: calc(var(--ha-space-2) * -1);
    background: none;
    border: none;
    outline: none;
    display: inline;
    border-radius: var(--ha-border-radius-md);
    transition: background-color 180ms ease-in-out;
    min-width: 0;
    max-width: 100%;
    text-overflow: ellipsis;
    overflow: hidden;
    text-align: start;
  }
  .title button.breadcrumb {
    cursor: pointer;
  }
  .title button.breadcrumb:focus-visible,
  .title button.breadcrumb:hover {
    background-color: rgba(var(--rgb-secondary-text-color), 0.08);
  }
`;
