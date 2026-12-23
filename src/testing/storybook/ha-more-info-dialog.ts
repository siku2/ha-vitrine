import {
  mdiChevronLeft,
  mdiClose,
  mdiCogOutline,
  mdiDevices,
  mdiDotsVertical,
  mdiDownload,
  mdiInformationOutline,
  mdiLinkVariant,
  mdiPlusBoxMultipleOutline,
} from "@mdi/js";
import { LitElement, type TemplateResult, css, html, nothing } from "lit";
import type { HomeAssistant } from "~/ha/hass";
import type { MoreInfoData, MoreInfoDetail } from "~/ha/more-info";
import { styleMap } from "lit/directives/style-map.js";
import "./ha-adaptive-dialog";
import "./ha-dropdown";

const AREA = "Outside";

const PAGES: Record<string, string> = {
  settings: "Settings",
  add_to: "Add to…",
  related: "Related",
  details: "Details",
};

const item = (value: string, icon: string, label: string): TemplateResult =>
  html`<ha-dropdown-item .value=${value}>
    <ha-svg-icon slot="icon" .path=${icon}></ha-svg-icon>${label}
  </ha-dropdown-item>`;

// HA's dialog for an entity. It shows the cards' own views. HA's pages are empty.
class HaMoreInfoDialog extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: {},
    data: { attribute: false },
    open: { state: true },
    page: { state: true },
    fill: { state: true },
    ratio: { state: true },
    controls: { state: true },
    above: { state: true },
    below: { state: true },
  };
  declare hass: HomeAssistant;
  declare entity: string;
  declare data?: MoreInfoData;
  declare open: boolean;
  declare page: string;
  declare fill: boolean;
  declare ratio?: number;
  declare controls: string;
  // Whether there is more to scroll to in either direction.
  declare above: boolean;
  declare below: boolean;

  private view?: HTMLElement;
  private resize = new ResizeObserver(() => this.onScroll());

  constructor() {
    super();
    this.open = true;
    this.page = "info";
    this.fill = false;
    this.controls = "0px";
    this.above = false;
    this.below = false;
  }

  private onScroll = (): void => {
    const el = this.renderRoot.querySelector<HTMLElement>(".content");
    if (!el) return;
    this.above = el.scrollTop > 4;
    this.below = el.scrollHeight - el.clientHeight > el.scrollTop + 4;
  };

  protected firstUpdated(): void {
    for (const el of this.renderRoot.querySelectorAll(".content, .inner")) this.resize.observe(el);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  private onMenu = (e: CustomEvent<{ item: { value: string } }>): void => {
    const page = e.detail.item.value;
    if (page in PAGES) this.page = page;
  };

  private enlarge = (): void => {
    document.startViewTransition(async () => {
      this.fill = !this.fill;
      await this.updateComplete;
    });
  };

  static styles = css`
    :host {
      --ha-bottom-sheet-height: calc(100dvh - 48px);
      --ha-bottom-sheet-max-height: var(--ha-bottom-sheet-height);
    }
    ha-adaptive-dialog {
      --dialog-surface-margin-top: var(--ha-space-10);
      --ha-dialog-max-height: calc(100svh - var(--dialog-surface-margin-top) - var(--ha-space-2));
      --video-max-height: calc(100svh - var(--ha-space-20) - 68px - var(--controls-height));
      --ha-dialog-width-transition:
        min-width var(--ha-animation-duration-normal) ease-out,
        max-width var(--ha-animation-duration-normal) ease-out;
    }
    .title {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: calc(var(--ha-space-2) * -1);
    }
    .title p {
      width: 100%;
      min-width: 0;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .title .breadcrumb {
      max-width: 100%;
      min-width: 0;
      margin: calc(var(--ha-space-2) * -1) calc(var(--ha-space-1) * -1) calc(var(--ha-space-1) * -1);
      padding: var(--ha-space-1);
      overflow: hidden;
      border: none;
      border-radius: var(--ha-border-radius-md);
      font-family: inherit;
      font-size: var(--ha-font-size-m);
      line-height: 16px;
      text-align: left;
      text-overflow: ellipsis;
      color: var(--secondary-text-color);
      background: none;
      cursor: pointer;
      transition: background-color 180ms ease-in-out;
    }
    .breadcrumb:hover,
    .breadcrumb:focus-visible {
      outline: none;
      background-color: rgba(var(--rgb-secondary-text-color), 0.08);
    }
    .wrapper {
      position: relative;
      flex: 1 1 auto;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .content {
      flex: 1;
      overflow: auto;
      scrollbar-gutter: stable;
      scrollbar-color: var(--scrollbar-thumb-color) transparent;
      scrollbar-width: thin;
    }
    .fade {
      position: absolute;
      inset: 0 0 auto;
      height: var(--ha-space-2);
      opacity: 0;
      pointer-events: none;
      background: linear-gradient(var(--ha-color-shadow-scrollable-fade), transparent);
      transition: opacity 180ms ease-in-out;
    }
    .fade.bottom {
      inset: auto 0 0;
      transform: rotate(180deg);
    }
    .fade.visible {
      opacity: 1;
    }
    .page {
      height: 480px;
      padding: var(--ha-space-6);
      color: var(--secondary-text-color);
    }
  `;

  private renderView() {
    const tag = this.data?.vitrine.tag;
    if (!tag) return html`<div class="page">Home Assistant shows its own content here.</div>`;
    const { hass, data } = this;
    this.view ??= document.createElement(tag);
    return Object.assign(this.view, { hass, data, stateObj: hass.states[this.entity] });
  }

  private renderActions() {
    return html`<ha-icon-button
        slot="headerActionItems"
        .label=${"Settings"}
        .path=${mdiCogOutline}
        @click=${() => (this.page = "settings")}
      ></ha-icon-button>
      <ha-dropdown slot="headerActionItems" placement="bottom-end" @wa-select=${this.onMenu}>
        <ha-icon-button slot="trigger" .label=${"Menu"} .path=${mdiDotsVertical}></ha-icon-button>
        ${item("snapshot", mdiDownload, "Download snapshot")}
        <wa-divider></wa-divider>
        ${item("add_to", mdiPlusBoxMultipleOutline, "Add to…")}
        <wa-divider></wa-divider>
        ${item("device", mdiDevices, "Device info")} ${item("related", mdiLinkVariant, "Related")}
        ${item("details", mdiInformationOutline, "Details")}
      </ha-dropdown>`;
  }

  protected render() {
    const info = this.page === "info";
    const ratio = info ? this.ratio : undefined;
    const name = this.hass.states[this.entity]?.attributes.friendly_name ?? this.entity;
    const breadcrumb = info ? [AREA] : [AREA, name];
    // Like HA, the view is made again after another page.
    if (!info) this.view = undefined;
    return html`<ha-adaptive-dialog
      .open=${this.open}
      .width=${this.fill ? "full" : ratio ? "large" : "medium"}
      .accessibleLabel=${name}
      style=${styleMap({
        "--controls-height": this.controls,
        "--ha-dialog-width-lg": ratio
          ? `clamp(580px, calc(var(--video-max-height) * ${ratio}), 1920px)`
          : undefined,
      })}
      @camera-aspect-ratio-changed=${(e: CustomEvent<{ aspectRatio: number }>) =>
        (this.ratio = e.detail.aspectRatio)}
      @camera-controls-height-changed=${(e: CustomEvent<{ height: string }>) =>
        (this.controls = e.detail.height)}
      @closed=${() => this.remove()}
    >
      <ha-icon-button
        slot="headerNavigationIcon"
        .label=${info ? "Close" : "Back to info"}
        .path=${info ? mdiClose : mdiChevronLeft}
        @click=${() => (info ? (this.open = false) : (this.page = "info"))}
      ></ha-icon-button>
      <span slot="headerTitle" class="title" @click=${this.enlarge}>
        <button class="breadcrumb" @click=${(e: Event) => e.stopPropagation()}>
          ${breadcrumb.join(" ▸ ")}
        </button>
        <p>${info ? name : PAGES[this.page]}</p>
      </span>
      ${info ? this.renderActions() : nothing}
      <div class="wrapper">
        <div class="content" @scroll=${this.onScroll}>
          <div class="inner">
            ${
              info
                ? this.renderView()
                : html`<div class="page">Home Assistant shows its own page here.</div>`
            }
          </div>
        </div>
        <div class="fade ${this.above ? "visible" : ""}"></div>
        <div class="fade bottom ${this.below ? "visible" : ""}"></div>
      </div>
    </ha-adaptive-dialog>`;
  }
}

customElements.define("ha-more-info-dialog", HaMoreInfoDialog);

// Opens it for every card, like HA. It goes next to the card for the story's theme.
window.addEventListener("hass-more-info", (e) => {
  const { entityId, data } = (e as CustomEvent<MoreInfoDetail>).detail;
  const card = e
    .composedPath()
    .find(
      (n): n is HTMLElement & { hass: HomeAssistant } => n instanceof HTMLElement && "hass" in n,
    );
  if (!card) return;
  const dialog = Object.assign(document.createElement("ha-more-info-dialog"), {
    hass: card.hass,
    entity: entityId,
    data,
  });
  document.querySelector(".theme")?.append(dialog);
});
