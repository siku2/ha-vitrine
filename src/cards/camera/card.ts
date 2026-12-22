import { LitElement, css, html, nothing } from "lit";
import { epochMs } from "~/design/epoch";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import { entityName } from "~/ha/entity";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { type CameraConfig, parseConfig } from "./config";
import type { CameraDialogParams } from "./dialog";
import "./dialog";
import { type FootageSource, KIND_ICONS, type Session, sessions } from "./footage";
import { cameraForm } from "./form";
import { ProtectSource } from "./protect";
import { stubConfig } from "./stub";

const DAY = 86_400_000;
const REFRESH_MS = 60_000;

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["day", DAY],
  ["hour", 3_600_000],
  ["minute", 60_000],
  ["second", 1_000],
];

const ago = (language: string, ms: number): string => {
  const [unit, size] = UNITS.find(([, size]) => ms >= size) ?? ["second", 1_000];
  return new Intl.RelativeTimeFormat(language, { numeric: "auto", style: "narrow" }).format(
    -Math.floor(ms / size),
    unit,
  );
};

// Live pictures of one or more cameras. A tap opens the camera with its recordings.
export class CameraCard extends LitElement {
  static properties = { source: { attribute: false } };

  // UniFi Protect unless set, like in Storybook.
  declare source?: FootageSource;

  private protect = new ProtectSource();
  private config?: CameraConfig;
  private _hass?: HomeAssistant;
  private latest = new Map<string, Session>();
  private timer?: ReturnType<typeof setInterval>;

  static getConfigForm(): ConfigForm {
    return cameraForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<CameraConfig, "type"> {
    return stubConfig(hass);
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    void this.refresh();
  }

  getCardSize(): number {
    return 4;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  set hass(hass: HomeAssistant) {
    const first = !this._hass;
    this._hass = hass;
    this.protect.hass = hass;
    if (first) void this.refresh();
    this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => void this.refresh(), REFRESH_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("source")) void this.refresh();
  }

  private get footage(): FootageSource {
    return this.source ?? this.protect;
  }

  private async refresh(): Promise<void> {
    const c = this.config;
    const source = this.footage;
    if (!c || !this._hass) return;
    const now = epochMs(Temporal.Now.instant().epochMilliseconds);
    await Promise.all(
      c.entities.map(async (entity) => {
        const footage = await source
          .load(entity, { start: epochMs(now - DAY), end: now })
          .catch(() => undefined);
        const last = footage && sessions(footage.detections).at(-1);
        if (last) this.latest.set(entity, last);
        else this.latest.delete(entity);
      }),
    );
    this.requestUpdate();
  }

  private open(entity: string): void {
    const c = this.config;
    if (!c) return;
    const source = this.footage;
    const dialogParams: CameraDialogParams = { entity, source };
    this.dispatchEvent(
      new CustomEvent("show-dialog", {
        bubbles: true,
        composed: true,
        detail: {
          dialogTag: "vitrine-camera-dialog",
          dialogImport: () => customElements.whenDefined("ha-adaptive-dialog"),
          dialogParams,
          addHistory: true,
        },
      }),
    );
  }

  private renderTile(hass: HomeAssistant, source: FootageSource, entity: string) {
    const last = this.latest.get(entity);
    const kind = last?.kinds[0];
    return html`<button class="tile interactive" @click=${() => this.open(entity)}>
      ${source.preview(entity)}
      <div class="caption">
        <span class="name">${entityName(hass, entity) ?? entity}</span>
        ${
          last && kind
            ? html`<span class="last">
                <ha-icon .icon=${KIND_ICONS[kind]}></ha-icon>
                ${ago(hass.locale.language, Temporal.Now.instant().epochMilliseconds - last.start)}
              </span>`
            : nothing
        }
      </div>
    </button>`;
  }

  protected render() {
    const hass = this._hass;
    const c = this.config;
    if (!hass || !c) return nothing;
    const source = this.footage;
    const several = c.entities.length > 1;
    return html`<ha-card>
      <div class="grid ${several ? "several" : ""}">
        ${c.entities.map((e) => this.renderTile(hass, source, e))}
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    css`
      :host {
        display: block;
      }
      ha-icon {
        display: flex;
      }
      ha-card {
        height: 100%;
        overflow: hidden;
      }
      .grid {
        display: grid;
        container-type: inline-size;
      }
      .grid.several {
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
        gap: 4px;
      }
      .tile {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 0;
        background: #000;
      }
      .tile > :first-child {
        display: block;
        width: 100%;
        height: 100%;
      }
      .caption {
        position: absolute;
        inset: auto 0 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 24px 12px 8px;
        color: #fff;
        background: linear-gradient(transparent, rgb(0 0 0 / 60%));
      }
      .name {
        font-weight: 500;
      }
      .last {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: var(--ha-font-size-s);
        --mdc-icon-size: 16px;
      }
    `,
  ];
}
