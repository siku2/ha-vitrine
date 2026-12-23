import { LitElement, type PropertyValues, css, html, nothing, unsafeCSS } from "lit";
import { type EpochMs, epochMs, toInstant } from "~/design/epoch";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import { formatTime, timeZone } from "~/ha/time";
import { localize as t } from "~/i18n";
import {
  type DetectionKind,
  type Footage,
  type FootageSource,
  KIND_ICONS,
  type Session,
  nextRecording,
  recordingAt,
  snap,
  sessions,
  shownKinds,
} from "./footage";
import type { MoreInfoData } from "./more-info";
import "./rail";

export const VIEW_TAG = "vitrine-camera-view";
export const FAILED_EVENT = "vitrine-camera-failed";

const HOUR = 3_600_000;
const HISTORY_MS = 48 * HOUR;
const SKIP_MS = 10_000;
const SPEEDS = [1, 2, 4, 8];
// Seeking this close to now goes live.
const LIVE_MS = 2_000;
// An event is highlighted from a little before to a little after its detections.
const ACTIVE_PAD_MS = 3_000;
// The clock runs on its own when the screen stops sending frame times for this long.
const DRIVEN_MS = 300;
const GLIDE_MS = 250;
// How close to a recording a release in a gap still counts as on it.
const GRACE_PX = 32;

const RATIO = 16 / 9;
const LIST_PX = 300;
const GAP_PX = 16;
const PADDING_PX = 24;
// Room for the list next to the picture. HA uses a bottom sheet on smaller screens.
const WIDE = "(min-width: 820px)";

const AUDIO_KEY = "vitrine-camera-audio";

interface Audio {
  muted: boolean;
  volume: number;
}

// Starts muted, like Protect. Remembered per browser.
const loadAudio = (): Audio => {
  try {
    const a = JSON.parse(localStorage.getItem(AUDIO_KEY) ?? "null") as Partial<Audio> | null;
    if (typeof a?.volume === "number") return { muted: a.muted !== false, volume: a.volume };
  } catch {
    // Broken or blocked storage keeps the defaults.
  }
  return { muted: true, volume: 1 };
};

const saveAudio = (audio: Audio): void => {
  try {
    localStorage.setItem(AUDIO_KEY, JSON.stringify(audio));
  } catch {
    // The setting just isn't remembered.
  }
};

interface Position {
  entity: string;
  at: EpochMs | null;
  playing: boolean;
  speed: number;
  span: number;
  filter: ReadonlySet<DetectionKind>;
}

// HA removes the view for its settings page. Kept per dialog, and HA makes a new one each time
// it opens.
const positions = new WeakMap<Element, Position>();

const dialogOf = (node: Element): Element | null => {
  const dialog = node.closest("ha-adaptive-dialog");
  if (dialog) return dialog;
  const root = node.getRootNode();
  return root instanceof ShadowRoot ? dialogOf(root.host) : null;
};

// A camera with its recordings, shown inside HA's more-info dialog.
export class CameraView extends LitElement {
  static properties = {
    hass: { attribute: false },
    stateObj: { attribute: false },
    data: { attribute: false },
    at: { state: true },
    playing: { state: true },
    speed: { state: true },
    span: { state: true },
    footage: { state: true },
    filter: { state: true },
    now: { state: true },
    failed: { state: true },
    muted: { state: true },
    volume: { state: true },
  };

  declare hass?: HomeAssistant;
  declare stateObj?: HassEntityState;
  declare data?: MoreInfoData;
  // Null while live.
  declare at: EpochMs | null;
  declare playing: boolean;
  declare speed: number;
  declare span: number;
  declare footage?: Footage;
  declare filter: ReadonlySet<DetectionKind>;
  declare now: EpochMs;
  declare failed: boolean;
  declare muted: boolean;
  declare volume: number;

  private entity?: string;
  private dialog?: Element | null;
  private frame?: number;
  private lastFrame?: number;
  private scrubbing = false;
  private scrubFrom = 0;
  private activeKey?: string;
  private glide?: { from: number; to: number | null; start: number };
  private waiting = false;
  private driven = 0;

  constructor() {
    super();
    this.at = null;
    this.playing = true;
    this.speed = 1;
    this.span = HOUR;
    this.filter = new Set();
    this.now = epochMs(Temporal.Now.instant().epochMilliseconds);
    this.failed = false;
    ({ muted: this.muted, volume: this.volume } = loadAudio());
  }

  private get source(): FootageSource | undefined {
    return this.data?.vitrineCamera;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.dialog = dialogOf(this);
    this.lastFrame = undefined;
    this.frame = requestAnimationFrame(this.tick);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this.frame) cancelAnimationFrame(this.frame);
    if (!this.dialog || !this.entity) return;
    const { entity, at, playing, speed, span, filter } = this;
    positions.set(this.dialog, { entity, at, playing, speed, span, filter });
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    const entity = this.stateObj?.entity_id;
    // Each screen reports for itself whether it waits.
    if (changed.has("at") && (changed.get("at") === null) !== (this.at === null))
      this.waiting = false;
    if (changed.has("stateObj") && entity && entity !== this.entity) void this.select(entity);
  }

  protected performUpdate(): void {
    try {
      super.performUpdate();
    } catch (err) {
      console.error("Vitrine couldn't show the camera", err);
      this.dispatchEvent(new CustomEvent(FAILED_EVENT, { bubbles: true, composed: true }));
    }
  }

  private async select(entity: string): Promise<void> {
    this.entity = entity;
    this.footage = undefined;
    this.failed = false;
    this.glide = undefined;
    const last = this.dialog && positions.get(this.dialog);
    const same = last?.entity === entity ? last : undefined;
    this.at = same?.at ?? null;
    this.playing = same?.playing ?? true;
    this.speed = same?.speed ?? 1;
    this.span = same?.span ?? HOUR;
    this.filter = same?.filter ?? new Set();
    const source = this.source;
    if (!source) return;
    const now = epochMs(Temporal.Now.instant().epochMilliseconds);
    try {
      const footage = await source.load(entity, {
        start: epochMs(now - HISTORY_MS),
        end: now,
      });
      if (this.entity === entity) this.footage = footage;
    } catch {
      if (this.entity === entity) this.failed = true;
    }
  }

  // HA sizes the dialog for a picture that fills the width, with controls below. The list next
  // to the picture is given as less height for the controls.
  private fit(): void {
    const stage = this.renderRoot.querySelector<HTMLElement>(".stage");
    const screen = this.renderRoot.querySelector<HTMLElement>(".screen");
    if (!stage || !screen) return;
    const below = stage.offsetHeight - screen.offsetHeight + PADDING_PX + 8;
    const beside = 2 * PADDING_PX + (matchMedia(WIDE).matches ? LIST_PX + GAP_PX : 0);
    this.tell("camera-aspect-ratio-changed", { aspectRatio: RATIO });
    this.tell("camera-controls-height-changed", {
      height: `${Math.round(below - beside / RATIO)}px`,
    });
  }

  private tell(type: string, detail: object): void {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private tick = (time: number): void => {
    const dt = this.lastFrame === undefined ? 0 : time - this.lastFrame;
    this.lastFrame = time;
    this.now = epochMs(Temporal.Now.instant().epochMilliseconds);
    const driven = time - this.driven < DRIVEN_MS;
    const g = this.glide;
    if (g) {
      const p = Math.min(1, (time - g.start) / GLIDE_MS);
      const to = g.to ?? this.now;
      this.at = epochMs(g.from + (to - g.from) * (1 - (1 - p) ** 3));
      if (p === 1) this.seek(g.to);
    } else if (this.at !== null && this.playing && !this.scrubbing && !this.waiting && !driven)
      this.advance(this.at + dt * this.speed);
    this.frame = requestAnimationFrame(this.tick);
  };

  // Playback skips the gaps between recordings and goes live after the last one.
  private advance(to: number): void {
    const recordings = this.footage?.recordings;
    let at: number | null = to;
    if (recordings && !recordingAt(recordings, to))
      at = nextRecording(recordings, to)?.start ?? null;
    this.seek(at);
  }

  private onTime = (e: CustomEvent<EpochMs>): void => {
    if (this.at === null || !this.playing || this.scrubbing || this.glide) return;
    this.driven = performance.now();
    this.at = e.detail;
  };

  private onWaiting = (e: CustomEvent<boolean>): void => {
    this.waiting = e.detail;
  };

  private seek(to: number | null): void {
    this.glide = undefined;
    this.at =
      to === null || to >= Temporal.Now.instant().epochMilliseconds - LIVE_MS ? null : epochMs(to);
  }

  // Gaps snap to a recording with a short glide, so the jump is easy to follow.
  private go(to: number, from: number = this.shown, grace = 0): void {
    const recordings = this.footage?.recordings;
    const target = recordings ? snap(recordings, to, from, this.now, grace) : to;
    this.seek(to);
    if (target !== to) this.glide = { from: to, to: target, start: performance.now() };
  }

  private get shown(): EpochMs {
    return this.at ?? this.now;
  }

  protected firstUpdated(): void {
    this.fit();
  }

  private get events(): Session[] {
    const all = sessions(this.footage?.detections ?? []);
    if (this.filter.size === 0) return all;
    return all.filter((s) => s.kinds.some((k) => this.filter.has(k)));
  }

  private jump(direction: -1 | 1): void {
    const events = this.events;
    const at = this.shown;
    const target =
      direction < 0
        ? events.filter((s) => s.start < at - ACTIVE_PAD_MS).at(-1)
        : events.find((s) => s.start > at + 1_000);
    if (target) this.seek(target.start);
    else if (direction > 0) this.seek(null);
  }

  private togglePlay(): void {
    if (this.at === null) this.at = this.now;
    this.playing = !this.playing;
  }

  private setAudio(muted: boolean, volume: number): void {
    this.muted = muted || volume === 0;
    this.volume = volume === 0 ? this.volume : volume;
    saveAudio({ muted: this.muted, volume: this.volume });
  }

  private onSpeed = (e: CustomEvent<{ item: { value?: string } }>): void => {
    this.speed = Number(e.detail.item.value);
  };

  private toggleKind(kind: DetectionKind): void {
    const next = new Set(this.filter);
    if (!next.delete(kind)) next.add(kind);
    this.filter = next;
  }

  private onKey = (e: KeyboardEvent): void => {
    const target = e.target as HTMLElement;
    if (target.closest("input, ha-dropdown")) return;
    switch (e.key) {
      case " ":
      case "k":
        this.togglePlay();
        break;
      case "m":
        this.setAudio(!this.muted, this.volume);
        break;
      case "ArrowLeft":
        this.go(this.shown - SKIP_MS);
        break;
      case "ArrowRight":
        this.go(this.shown + SKIP_MS);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  // Double tap on the left or right half, like in video apps.
  private onDoubleClick = (e: MouseEvent): void => {
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const back = e.clientX - box.left < box.width / 2;
    this.go(this.shown + (back ? -SKIP_MS : SKIP_MS));
  };

  private time(at: EpochMs, seconds = true): string {
    if (!this.hass) return "";
    return formatTime(this.hass, toInstant(at), {
      hour: "2-digit",
      minute: "2-digit",
      ...(seconds && { second: "2-digit" }),
    });
  }

  private duration(ms: number): string {
    const total = Math.max(1, Math.round(ms / 1000));
    const minutes = Math.floor(total / 60);
    return new Intl.DurationFormat(this.hass?.locale.language, { style: "narrow" }).format(
      minutes ? { minutes, seconds: total % 60 } : { seconds: total },
    );
  }

  private day(at: EpochMs): string {
    const hass = this.hass;
    if (!hass) return "";
    const zone = timeZone(hass);
    const date = toInstant(at).toZonedDateTimeISO(zone).toPlainDate();
    const today = Temporal.Now.plainDateISO(zone);
    const days = date.until(today).days;
    if (days < 2) {
      const text = new Intl.RelativeTimeFormat(hass.locale.language, { numeric: "auto" }).format(
        -days,
        "day",
      );
      return text.charAt(0).toUpperCase() + text.slice(1);
    }
    return formatTime(hass, toInstant(at), { weekday: "long", day: "numeric", month: "long" });
  }

  private renderScreen(source: FootageSource, entity: string) {
    const at = this.at;
    const recordings = this.footage?.recordings;
    const gap = at !== null && recordings && !recordingAt(recordings, at);
    const playback = {
      at,
      playing: this.playing,
      speed: this.speed,
      scrubbing: this.scrubbing || this.glide !== undefined,
      muted: this.muted,
      volume: this.volume,
    };
    return html`<div
      class="screen"
      @dblclick=${this.onDoubleClick}
      @screen-time=${this.onTime}
      @screen-waiting=${this.onWaiting}
    >
      ${source.screen(entity, playback)}
      ${this.waiting && !gap ? html`<div class="spinner"></div>` : nothing}
      ${gap ? html`<div class="gap">${t("no_recording")}</div>` : nothing}
      ${
        at === null
          ? html`<div class="badge live">${t("live")}</div>`
          : html`<div class="badge">${this.time(at)}</div>`
      }
    </div>`;
  }

  private button(icon: string, label: string, action: () => void, extra = "") {
    return html`<button
      class="control interactive ${extra}"
      title=${label}
      aria-label=${label}
      @click=${action}
    >
      <ha-icon .icon=${icon}></ha-icon>
    </button>`;
  }

  private renderControls() {
    const live = this.at === null;
    const playing = this.playing;
    const muted = this.muted;
    const volume = this.volume;
    const icon = muted
      ? "mdi:volume-off"
      : volume < 1 / 3
        ? "mdi:volume-low"
        : volume < 2 / 3
          ? "mdi:volume-medium"
          : "mdi:volume-high";
    return html`<div class="controls">
      <div class="start">
        ${this.button(icon, muted ? t("unmute") : t("mute"), () => this.setAudio(!muted, volume))}
        <input
          class="volume"
          type="range"
          min="0"
          max="1"
          step="0.05"
          aria-label=${t("volume")}
          .value=${String(muted ? 0 : volume)}
          @input=${(e: Event) => this.setAudio(false, Number((e.target as HTMLInputElement).value))}
        />
      </div>
      <div class="transport">
        ${this.button("mdi:skip-previous", t("previous_event"), () => this.jump(-1))}
        ${this.button("mdi:rewind-10", t("skip_back"), () => this.go(this.shown - SKIP_MS))}
        ${this.button(
          playing ? "mdi:pause" : "mdi:play",
          playing ? t("pause") : t("play"),
          () => this.togglePlay(),
          "main",
        )}
        ${this.button("mdi:fast-forward-10", t("skip_forward"), () => this.go(this.shown + SKIP_MS))}
        ${this.button("mdi:skip-next", t("next_event"), () => this.jump(1))}
      </div>
      <div class="end">${live ? nothing : this.renderPlaybackOptions()}</div>
    </div>`;
  }

  // Neither applies to the live stream.
  private renderPlaybackOptions() {
    return html`<ha-dropdown
        placement="top"
        @wa-select=${this.onSpeed}
        @closed=${(e: Event) => e.stopPropagation()}
      >
        <button slot="trigger" class="option interactive" title=${t("playback_speed")}>
          <ha-icon icon="mdi:speedometer"></ha-icon>${this.speed}x
        </button>
        ${SPEEDS.map(
          (s) =>
            html`<ha-dropdown-item .value=${String(s)} .selected=${s === this.speed}>
              ${s}x
            </ha-dropdown-item>`,
        )}
      </ha-dropdown>
      <button
        class="option go-live interactive"
        @click=${() => {
          this.seek(null);
          this.playing = true;
        }}
      >
        <ha-icon icon="mdi:broadcast"></ha-icon>${t("live")}
      </button>`;
  }

  private renderFilter() {
    const present = new Set((this.footage?.detections ?? []).map((d) => d.kind));
    const kinds = [...present].sort();
    if (kinds.length < 2) return nothing;
    return html`<div class="chips">
      ${kinds.map(
        (k) =>
          html`<button
            class="chip interactive ${this.filter.has(k) ? "selected" : ""}"
            aria-pressed=${this.filter.has(k)}
            @click=${() => this.toggleKind(k)}
          >
            <ha-icon .icon=${KIND_ICONS[k]}></ha-icon>${t(`detection.${k}`)}
          </button>`,
      )}
    </div>`;
  }

  private renderEvents(source: FootageSource, entity: string) {
    if (this.failed) return html`<p class="empty">${t("footage.failed")}</p>`;
    if (!this.footage) return nothing;
    const events = this.events.reverse();
    if (events.length === 0) return html`<p class="empty">${t("no_events")}</p>`;
    const at = this.shown;
    let lastDay = "";
    return events.map((s) => {
      const day = this.day(s.start);
      const header = day !== lastDay ? html`<h3 class="day">${day}</h3>` : nothing;
      lastDay = day;
      const active = s.start - ACTIVE_PAD_MS <= at && at <= s.end + ACTIVE_PAD_MS;
      const thumbnail = source.thumbnail(entity, s);
      const kinds = shownKinds(s);
      return html`${header}
        <button
          class="event interactive ${active ? "active" : ""}"
          data-start=${s.start}
          @click=${() => {
            this.seek(s.start);
            this.playing = true;
          }}
        >
          ${thumbnail ? html`<img src=${thumbnail} alt="" />` : html`<div class="no-thumb"></div>`}
          <div class="text">
            <div class="kinds">
              ${kinds.map((k) => html`<ha-icon .icon=${KIND_ICONS[k]}></ha-icon>`)}
              <span>${kinds.map((k) => t(`detection.${k}`)).join(", ")}</span>
            </div>
            <div class="secondary">
              <span>${this.time(s.start, false)}</span
              ><span>${this.duration(s.end - s.start)}</span>
            </div>
          </div>
        </button>`;
    });
  }

  // Keeps the active event in view in the list, once per change so manual scrolling wins.
  protected updated(): void {
    const row = this.renderRoot.querySelector<HTMLElement>(".event.active");
    const key = row?.dataset.start;
    if (key === this.activeKey) return;
    this.activeKey = key;
    const list = row?.closest<HTMLElement>(".list");
    if (!row || !list || list.scrollHeight <= list.clientHeight) return;
    const top = row.offsetTop - list.offsetTop - (list.clientHeight - row.offsetHeight) / 2;
    list.scrollTo({ top, behavior: "smooth" });
  }

  protected render() {
    const hass = this.hass;
    const entity = this.entity;
    const source = this.source;
    if (!hass || !entity || !source) return nothing;
    const events = this.events;
    return html`
      <div class="body" @keydown=${this.onKey}>
        <div class="layout">
          <div class="stage">
            ${this.renderScreen(source, entity)}
            <vitrine-camera-rail
              .hass=${hass}
              .now=${this.now}
              .at=${this.shown}
              .span=${this.span}
              .recordings=${this.footage?.recordings ?? []}
              .sessions=${events}
              @scrub=${(e: CustomEvent<number>) => {
                if (!this.scrubbing) this.scrubFrom = this.shown;
                this.scrubbing = true;
                this.seek(e.detail);
              }}
              @seek=${(e: CustomEvent<number>) => {
                const width = (e.target as HTMLElement).clientWidth || 1;
                const from = this.scrubbing ? this.scrubFrom : this.shown;
                this.go(e.detail, from, (GRACE_PX / width) * this.span);
                this.scrubbing = false;
              }}
              @zoom=${(e: CustomEvent<number>) => (this.span = e.detail)}
            ></vitrine-camera-rail>
            ${this.renderControls()}
          </div>
          <div class="events">
            <div class="pane">
              ${this.renderFilter()}
              <div class="list">${this.renderEvents(source, entity)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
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
      .body {
        isolation: isolate;
        padding: 8px ${PADDING_PX}px max(var(--safe-area-inset-bottom, 0px), ${PADDING_PX}px);
      }
      .layout {
        display: grid;
        gap: ${GAP_PX}px;
      }
      .stage {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-bottom: 8px;
        background: var(--ha-dialog-surface-background, var(--card-background-color));
      }
      /* Not a container query, or the layout would switch while the dialog's width animates. */
      @media ${unsafeCSS(WIDE)} {
        .layout {
          grid-template-columns: minmax(0, 1fr) ${LIST_PX}px;
        }
        .events {
          position: relative;
        }
        .pane {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
        }
        .list {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          scrollbar-width: thin;
        }
      }
      .screen {
        position: relative;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: var(--vitrine-radius);
        background: #000;
      }
      .screen > :first-child {
        display: block;
        width: 100%;
        height: 100%;
      }
      .gap {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: #fff;
        background: rgb(0 0 0 / 60%);
      }
      .spinner {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 40px;
        height: 40px;
        border: 4px solid rgb(255 255 255 / 30%);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(1turn);
        }
      }
      .badge {
        position: absolute;
        top: 8px;
        right: 8px;
        padding: 2px 8px;
        border-radius: 12px;
        font-size: var(--ha-font-size-s);
        font-variant-numeric: tabular-nums;
        color: #fff;
        background: rgb(0 0 0 / 55%);
      }
      .badge.live {
        background: var(--error-color, #db4437);
      }
      .controls {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
      }
      .transport {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .control {
        display: flex;
        padding: 8px;
        border-radius: 50%;
      }
      .control.main {
        --mdc-icon-size: 32px;
      }
      .start {
        justify-self: start;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .volume {
        width: 80px;
        accent-color: var(--primary-color);
      }
      .end {
        justify-self: end;
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .option {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 12px 6px 8px;
        border-radius: 16px;
        font-variant-numeric: tabular-nums;
        --mdc-icon-size: 18px;
      }
      .go-live {
        color: var(--primary-color);
      }
      @media (max-width: 600px) {
        .volume {
          display: none;
        }
        .controls {
          grid-template-columns: 1fr 1fr;
        }
        .transport {
          grid-row: 1;
          grid-column: 1 / -1;
          justify-content: center;
        }
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 8px;
      }
      .chip {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 12px;
        border: 1px solid var(--vitrine-divider);
        border-radius: 8px;
        font-size: var(--ha-font-size-s);
        --mdc-icon-size: 16px;
      }
      .chip.selected {
        border-color: transparent;
        background: color-mix(in srgb, var(--primary-color) 20%, transparent);
      }
      .day {
        margin: 16px 0 4px;
        font-size: var(--ha-font-size-s);
        font-weight: 500;
        color: var(--vitrine-text-secondary);
      }
      .day:first-of-type {
        margin-top: 0;
      }
      .event {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 4px;
        border-radius: 8px;
      }
      .event.active {
        background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      }
      .event img,
      .no-thumb {
        flex: none;
        width: 96px;
        aspect-ratio: 16 / 9;
        border-radius: 6px;
        object-fit: cover;
        background: var(--vitrine-divider);
      }
      .text {
        min-width: 0;
      }
      .kinds {
        display: flex;
        align-items: center;
        gap: 2px;
        --mdc-icon-size: 18px;
      }
      .kinds span {
        margin-left: 4px;
      }
      .secondary {
        display: flex;
        gap: 8px;
        font-size: var(--ha-font-size-s);
        color: var(--vitrine-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .empty {
        color: var(--vitrine-text-secondary);
      }
    `,
  ];
}

if (!customElements.get(VIEW_TAG)) customElements.define(VIEW_TAG, CameraView);
