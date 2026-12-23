import { LitElement, css, html, nothing } from "lit";
import { sourceFor } from "~/components/camera/protect-source";
import { type FootageSource, recentFootage } from "~/components/camera/source";
import "~/components/camera/tile";
import { openCamera } from "~/components/camera/view";
import { Loader } from "~/components/loader";
import { warning, warningStyles } from "~/components/warning";
import type { Footage } from "~/design/footage";
import { tokens } from "~/design/tokens";
import { entityName } from "~/ha/entity";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { localize as t } from "~/i18n";
import { type CameraConfig, parseConfig } from "./config";
import { cameraForm } from "./form";
import { stubConfig } from "./stub";

const REFRESH = Temporal.Duration.from({ minutes: 1 });
const RECENT = Temporal.Duration.from({ hours: 24 });

export class CameraCard extends LitElement {
  static properties = { source: { attribute: false } };
  // Replaces the camera's own recordings, like in Storybook.
  declare source?: FootageSource;

  private config?: CameraConfig;
  private _hass?: HomeAssistant;
  private recent = new Loader<Footage>(this, REFRESH);

  static getConfigForm(): ConfigForm {
    return cameraForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<CameraConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    this.requestUpdate();
  }

  getCardSize(): number {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  set hass(hass: HomeAssistant) {
    const old = this._hass;
    this._hass = hass;
    const id = this.config?.entity;
    const changed =
      !old ||
      old.locale !== hass.locale ||
      old.entities !== hass.entities ||
      (id !== undefined && old.states[id] !== hass.states[id]);
    if (changed) this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private footageSource(hass: HomeAssistant, entity: string): FootageSource | undefined {
    return this.source ?? sourceFor(hass, entity);
  }

  protected willUpdate(): void {
    const entity = this.config?.entity;
    const source = this._hass && entity ? this.footageSource(this._hass, entity) : undefined;
    this.recent.set(entity && source ? recentFootage(source, entity, RECENT) : undefined);
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c) return nothing;
    if (!hass.states[c.entity])
      return html`<ha-card>${warning(t("entity.missing", { entity: c.entity }))}</ha-card>`;
    return html`<ha-card>
      <vitrine-camera-tile
        .hass=${hass}
        .entity=${c.entity}
        .name=${entityName(hass, c.entity, c.name) ?? c.entity}
        .crop=${c.crop}
        .last=${this.recent.value?.sessions.at(-1)}
        @click=${() => openCamera(this, c.entity, this.footageSource(hass, c.entity), c.crop)}
      ></vitrine-camera-tile>
    </ha-card>`;
  }

  static styles = [
    tokens,
    warningStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        height: 100%;
        overflow: hidden;
      }
      vitrine-camera-tile {
        height: 100%;
      }
      .warning {
        margin: 8px;
      }
    `,
  ];
}
