import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { styleMap } from "lit/directives/style-map.js";
import "~/components/camera/picture";
import { measureRatio } from "~/components/camera/ratio";
import { sourceFor } from "~/components/camera/protect-source";
import type { FootageSource } from "~/components/camera/source";
import type { SessionPickEvent } from "~/components/event-list";
import "~/components/event-list";
import type { FilterChangeEvent, FilterOption } from "~/components/filter-menu";
import "~/components/filter-menu";
import { countEvents, kindOptions } from "~/components/kind-options";
import { Loader } from "~/components/loader";
import { type Mark, mark, markStyles } from "~/components/mark";
import { type Audio, loadAudio, saveAudio } from "~/components/player/audio";
import {
  controlStyles,
  playbackKey,
  speedControl,
  transportControls,
  volumeControls,
} from "~/components/player/controls";
import { type FrameTimeEvent, Playback, type WaitingEvent } from "~/components/player/playback";
import type { Block, ScrubEvent, SeekEvent, SkipEvent, ZoomEvent } from "~/components/timeline";
import "~/components/timeline";
import { type Rect, arrange, heightOf } from "~/design/arrange";
import {
  cameraColors,
  filterFootage,
  joinFootage,
  recordingCameras,
  sliceRecordings,
} from "~/design/cameras";
import { toEpochMs, toInstant } from "~/design/epoch";
import { type DetectionKind, type Footage, type Session, recordingAt } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import { entityName } from "~/ha/entity";
import type { ConfigForm } from "~/ha/form";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type CameraItem, type CameraWallConfig, parseConfig } from "./config";
import { cameraWallForm } from "./form";

const REFRESH = Temporal.Duration.from({ minutes: 1 });
const HISTORY = Temporal.Duration.from({ hours: 48 });
const HOUR = 3_600_000;
const GAP_PX = 8;
// Narrower cards show the events below the cameras.
const NARROW_PX = 700;
// The cameras take at most this share of a narrow card's height.
const MAX_SHARE = 0.5;
// They should fill this share of its width.
const FILL = 0.8;
// Smaller tiles only show the name.
const SMALL_PX = 240;
const countCameras = (count: number): string => t("some_cameras", { count });
const NO_FOOTAGE: Footage = { recordings: [], sessions: [] };

type Sources = ReadonlyMap<string, FootageSource>;

const loadAll = async (
  sources: Sources,
  previous: ReadonlyMap<string, Footage> | undefined,
): Promise<ReadonlyMap<string, Footage>> => {
  const now = Temporal.Now.instant();
  const range = { start: toEpochMs(now.subtract(HISTORY)), end: toEpochMs(now) };
  const entries = [...sources];
  const results = await Promise.allSettled(entries.map(([id, s]) => s.load(id, range)));
  if (results.length > 0 && results.every((r) => r.status === "rejected"))
    throw new Error("No camera could load its recordings");
  // A camera that fails keeps what it had. Without that, it's missing.
  return new Map(
    entries.flatMap(([id], i): [string, Footage][] => {
      const result = results[i]!;
      const footage = result.status === "fulfilled" ? result.value : previous?.get(id);
      return footage ? [[id, footage]] : [];
    }),
  );
};

export class CameraWallCard extends LitElement {
  static properties = {
    pinned: { state: true },
    kinds: { state: true },
    shown: { state: true },
    span: { state: true },
    audio: { state: true },
    size: { state: true },
    cardSize: { state: true },
  };
  // The camera that the user made large.
  declare pinned?: string;
  // The kinds of events and the cameras to show. Empty shows all.
  declare kinds: ReadonlySet<DetectionKind>;
  declare shown: ReadonlySet<string>;
  declare span: number;
  declare audio: Audio;
  // The space for the cameras.
  declare size: { width: number; height: number };
  declare cardSize: { width: number; height: number };

  private config?: CameraWallConfig;
  private _hass?: HomeAssistant;
  private playback = new Playback(this);
  private footage = new Loader<ReadonlyMap<string, Footage>>(this, REFRESH);
  // The footage that matches the filters, per camera and joined. Only made again when they change.
  private matching: ReadonlyMap<string, Footage> = new Map();
  private blocks: Block[] = [];
  private kindOptions: FilterOption<DetectionKind>[] = [];
  private cameraOptions: FilterOption[] = [];
  private marks: ReadonlyMap<string, Mark> = new Map();
  private filtered?: unknown[];
  private large: ReadonlySet<string> = new Set();
  private observed?: Element;
  private observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const { width, height } = contentRect;
      // A hidden card has no size. The tiles stay until it shows again.
      if (width === 0) continue;
      if (target === this.observed) this.size = { width, height };
      else this.cardSize = { width, height };
    }
  });

  static getConfigForm(): ConfigForm {
    return cameraWallForm();
  }

  static getStubConfig(hass: HomeAssistant): Omit<CameraWallConfig, "type"> {
    const all = Object.keys(hass.states).filter((id) => id.startsWith("camera."));
    const recorded = all.filter((id) => sourceFor(hass, id));
    const cameras = (recorded.length > 0 ? recorded : all).slice(0, 4);
    return { cameras: cameras.map((entity) => ({ entity })) };
  }

  constructor() {
    super();
    this.kinds = new Set();
    this.shown = new Set();
    this.span = HOUR;
    this.audio = loadAudio();
    this.size = { width: 0, height: 0 };
    this.cardSize = { width: 0, height: 0 };
    this.addEventListener("ratio-change", () => this.requestUpdate());
  }

  setConfig(config: unknown): void {
    this.config = parseConfig(config);
    const { cameras } = this.config;
    const colors = cameraColors(cameras.map((c) => c.color));
    this.marks = new Map(cameras.map((c, i) => [c.entity, { color: colors[i]!, icon: c.icon }]));
    // Removed cameras would still mute or hide the others.
    if (this.pinned && !this.marks.has(this.pinned)) this.pinned = undefined;
    this.shown = new Set([...this.shown].filter((id) => this.marks.has(id)));
    this.requestUpdate();
  }

  getCardSize(): number {
    return 12;
  }

  getGridOptions() {
    return { columns: "full", rows: 11, min_columns: 6, min_rows: 10 };
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this.requestUpdate();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer.disconnect();
    this.observed = undefined;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.requestUpdate();
  }

  private get cameras(): readonly CameraItem[] {
    return this.config?.cameras ?? [];
  }

  private sourceOf(entity: string): FootageSource | undefined {
    return this._hass && sourceFor(this._hass, entity);
  }

  private sources(): Sources {
    return new Map(
      this.cameras.flatMap(({ entity }): [string, FootageSource][] => {
        const source = this.sourceOf(entity);
        return source ? [[entity, source]] : [];
      }),
    );
  }

  private name({ entity, name }: CameraItem): string {
    return (this._hass && entityName(this._hass, entity, name)) ?? entity;
  }

  protected willUpdate(): void {
    const sources = this.sources();
    this.footage.set(
      sources.size > 0
        ? { key: [...sources.keys()].join(), load: (previous) => loadAll(sources, previous) }
        : undefined,
    );
    if (this._hass) for (const { entity } of this.cameras) measureRatio(this, this._hass, entity);
    this.filter();
    this.focusCameras();
  }

  private filter(): void {
    const { kinds, shown, cameras } = this;
    const footage = this.footage.value;
    const inputs = [footage, kinds, shown, cameras, this._hass?.entities, this._hass?.locale];
    if (inputs.every((x, i) => x === this.filtered?.[i]) && this.filtered) return;
    this.filtered = inputs;
    const visible = cameras.filter((c) => shown.size === 0 || shown.has(c.entity));
    this.matching = new Map(
      visible.map((c) => [c.entity, filterFootage(footage?.get(c.entity) ?? NO_FOOTAGE, kinds)]),
    );
    this.blocks = sliceRecordings(
      visible.map((c) => ({
        color: this.marks.get(c.entity)!.color,
        footage: this.matching.get(c.entity) ?? NO_FOOTAGE,
      })),
    );
    const joined = joinFootage(this.matching);
    this.playback.footage = footage && joined;
    this.playback.sessions = joined.sessions;
    const all = [...(footage?.values() ?? [])].flatMap((f) => f.sessions);
    this.kindOptions = kindOptions(all, kinds);
    this.cameraOptions = cameras.map((c) => ({
      value: c.entity,
      label: this.name(c),
      icon: mark(this.marks.get(c.entity)!, "icon"),
    }));
  }

  // The cameras that recorded something are large. The tiles would jump around while scrubbing and
  // in gaps, where the last ones stay.
  private focusCameras(): void {
    const { playback, pinned } = this;
    if (pinned && this.cameras.some((c) => c.entity === pinned)) this.large = new Set([pinned]);
    else if (playback.showsLive) this.large = new Set();
    else if (!playback.scrubbing) {
      const recording = recordingCameras(this.matching, playback.time);
      if (recording.length > 0) this.large = new Set(recording);
    }
  }

  // The camera whose video runs the clock. The others follow it.
  private get leader(): string | undefined {
    if (this.playback.showsLive) return undefined;
    const recording = recordingCameras(this.matching, this.playback.time);
    return recording.find((id) => this.large.has(id)) ?? recording[0];
  }

  // The camera with sound. Live, that's only one that the user picked.
  private get loud(): string | undefined {
    return this.pinned ?? this.leader;
  }

  protected updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    const stage = this.renderRoot.querySelector(".stage");
    if (stage && stage !== this.observed) {
      this.observed = stage;
      this.observer.observe(stage);
      this.observer.observe(this.renderRoot.querySelector("ha-card")!);
    }
    // Nobody would end the wait of a video that doesn't run the clock anymore.
    if (!this.leader) this.playback.wait(false);
  }

  private setAudio(audio: Audio): void {
    this.audio = audio;
    saveAudio(audio);
  }

  private onKey = (e: KeyboardEvent): void => {
    playbackKey(e, this.playback, () => this.setAudio({ ...this.audio, muted: !this.audio.muted }));
  };

  private pin(entity: string): void {
    this.pinned = this.pinned === entity ? undefined : entity;
  }

  private thumbnail = (s: Session) => {
    return s.camera && this.sourceOf(s.camera)?.thumbnail(s.camera, s);
  };

  private cameraOf = (s: Session) => {
    const camera = this.cameras.find((c) => c.entity === s.camera);
    return camera && { name: this.name(camera), mark: this.marks.get(camera.entity)! };
  };

  private renderCamera(hass: HomeAssistant, camera: CameraItem, rect: Rect) {
    const { entity, crop } = camera;
    const { playback, audio, leader } = this;
    const name = this.name(camera);
    const pinned = this.pinned === entity;
    const source = this.sourceOf(entity);
    const loaded = this.footage.value;
    const footage = loaded?.get(entity) ?? NO_FOOTAGE;
    const lost = !!source && (loaded ? !loaded.has(entity) : this.footage.failed);
    const idle = !playback.showsLive && !recordingAt(footage.recordings, playback.time);
    const small = rect.width < SMALL_PX;
    const place = {
      left: `${rect.x}px`,
      top: `${rect.y}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    };
    const label = pinned ? t("unpin_camera", { name }) : t("pin_camera", { name });
    return html`<div class="tile ${idle && small ? "idle" : ""}" style=${styleMap(place)}>
      ${
        hass.states[entity]
          ? html`<vitrine-camera-picture
              .hass=${hass}
              .source=${source}
              .entity=${entity}
              .footage=${footage}
              .playback=${playback}
              .audio=${entity === this.loud ? audio : { ...audio, muted: true }}
              .crop=${crop}
              .small=${small}
              .lost=${lost}
              .follows=${entity !== leader}
              @frame-time=${(e: FrameTimeEvent) => entity === leader && playback.follow(e.at)}
              @waiting-change=${(e: WaitingEvent) => entity === leader && playback.wait(e.waiting)}
              @sound-blocked=${() => (this.audio = { ...audio, muted: true })}
            ></vitrine-camera-picture>`
          : html`<div class="missing">${t("entity.missing", { entity })}</div>`
      }
      ${entity === leader && playback.waiting ? html`<div class="spinner"></div>` : nothing}
      <button class="pin" title=${label} aria-label=${label} @click=${() => this.pin(entity)}>
        <span class="caption">
          ${mark(this.marks.get(entity)!)}
          <span class="name">${name}</span>
          ${pinned ? html`<ha-icon icon="mdi:pin"></ha-icon>` : nothing}
        </span>
      </button>
    </div>`;
  }

  // Without `recorded`, there's only the live picture.
  private renderBar(hass: HomeAssistant, recorded: boolean) {
    const { playback, audio } = this;
    const live = playback.live;
    return html`<div class="bar">
      <div class="time">
        ${
          live
            ? html`<span class="pill live">${t("live")}</span>`
            : html`<span class="pill clock"
                  >${formatTime(hass, toInstant(playback.time), { timeStyle: "medium" })}</span
                >
                <button
                  class="pill interactive"
                  title=${t("go_live")}
                  @click=${() => playback.goLive()}
                >
                  <ha-icon icon="mdi:broadcast"></ha-icon>${t("live")}
                </button>`
        }
      </div>
      <div class="transport">${recorded ? transportControls(playback) : nothing}</div>
      <div class="options">
        ${live ? nothing : speedControl(playback)}
        ${volumeControls(audio, (next) => this.setAudio(next), {
          // Live, all cameras are silent until one is picked.
          disabled: live && !this.pinned,
        })}
      </div>
    </div>`;
  }

  private renderEvents(hass: HomeAssistant) {
    if (!this.footage.value)
      return this.footage.failed ? html`<p>${t("footage.failed")}</p>` : nothing;
    return html`
      <div class="filters">
        ${
          this.cameraOptions.length > 1
            ? html`<vitrine-filter-menu
                .options=${this.cameraOptions}
                .selected=${this.shown}
                .all=${t("all_cameras")}
                .count=${countCameras}
                @filter-change=${(e: FilterChangeEvent) => (this.shown = e.selected)}
              ></vitrine-filter-menu>`
            : nothing
        }
        <vitrine-filter-menu
          .options=${this.kindOptions}
          .selected=${this.kinds}
          .all=${t("all_events")}
          .count=${countEvents}
          @filter-change=${(e: FilterChangeEvent<DetectionKind>) => (this.kinds = e.selected)}
        ></vitrine-filter-menu>
      </div>
      <vitrine-event-list
        .hass=${hass}
        .thumbnail=${this.thumbnail}
        .source=${this.cameraOf}
        .sessions=${this.playback.sessions}
        .active=${this.playback.session}
        @session-pick=${(e: SessionPickEvent) => this.playback.pick(e.session)}
      ></vitrine-event-list>
    `;
  }

  // Where the cameras go. In a narrow card with events, their area is only as high as they are.
  private place(recorded: boolean): { rects: Rect[]; height?: number } {
    const { cardSize, size } = this;
    if (size.width === 0 || cardSize.width === 0) return { rects: [] };
    const large = this.cameras.map((c) => this.large.has(c.entity));
    if (!recorded || cardSize.width > NARROW_PX) return { rects: arrange(large, size, GAP_PX) };
    const { width } = size;
    const height = heightOf(
      arrange(large, { width, height: cardSize.height * MAX_SHARE }, GAP_PX, FILL),
    );
    return { rects: arrange(large, { width, height }, GAP_PX, FILL), height };
  }

  protected render() {
    const hass = this._hass;
    if (!hass || !this.config) return nothing;
    const { cameras, playback } = this;
    const recorded = cameras.some((c) => this.sourceOf(c.entity));
    const { rects, height } = this.place(recorded);
    return html`<ha-card>
      <div class="layout ${recorded ? "" : "live-only"}" @keydown=${this.onKey}>
        <div class="stage" style=${height === undefined ? "" : `height: ${height}px`}>
          ${repeat(
            rects.length > 0 ? cameras : [],
            (c) => c.entity,
            (c, i) => this.renderCamera(hass, c, rects[i]!),
          )}
        </div>
        <div class="controls">
          ${this.renderBar(hass, recorded)}
          ${
            recorded
              ? html`<vitrine-timeline
                  .hass=${hass}
                  .now=${playback.now}
                  .at=${playback.time}
                  .span=${this.span}
                  .recordings=${this.blocks}
                  .sessions=${playback.sessions}
                  .active=${playback.session}
                  .source=${this.cameraOf}
                  @scrub=${(e: ScrubEvent) => playback.scrub(e.at)}
                  @seek=${(e: SeekEvent) => playback.settle(e.at, e.grace, e.session)}
                  @skip=${(e: SkipEvent) => playback.skip(e.direction)}
                  @zoom=${(e: ZoomEvent) => (this.span = e.span)}
                ></vitrine-timeline>`
              : nothing
          }
        </div>
        ${recorded ? html`<div class="events">${this.renderEvents(hass)}</div>` : nothing}
      </div>
    </ha-card>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    controlStyles,
    markStyles,
    css`
      :host {
        display: block;
        height: 100%;
      }
      ha-card {
        /* The long list of events must not make the card higher. */
        container-type: size;
        position: relative;
        height: 100%;
        min-height: 630px;
        overflow: hidden;
      }
      ha-icon {
        display: flex;
      }
      p {
        margin: 0;
        color: var(--vitrine-text-secondary);
      }
      .layout {
        box-sizing: border-box;
        display: grid;
        grid-template: minmax(0, 1fr) auto / minmax(0, 1fr) 300px;
        gap: 8px 16px;
        position: absolute;
        inset: 0;
        padding: 12px;
      }
      .live-only {
        grid-template-columns: minmax(0, 1fr);
      }
      .stage {
        position: relative;
        min-height: 0;
      }
      .controls {
        grid-row: 2;
        min-width: 0;
      }
      .events {
        grid-area: 1 / 2 / 3 / 3;
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-height: 0;
      }
      .filters {
        display: grid;
        grid-auto-columns: minmax(0, 1fr);
        grid-auto-flow: column;
        gap: 8px;
      }
      vitrine-event-list {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        scrollbar-color: var(--scrollbar-thumb-color) transparent;
        scrollbar-width: thin;
      }
      vitrine-timeline {
        --track: 18px;
        --track-radius: 4px;
      }
      .tile {
        position: absolute;
        overflow: hidden;
        border-radius: var(--vitrine-radius);
        color: #fff;
        background: #000;
        transition-property: left, top, width, height;
        transition-duration: 250ms;
        transition-timing-function: ease-out;
      }
      @media (prefers-reduced-motion: reduce) {
        .tile {
          transition: none;
        }
      }
      /* Larger ones say why. */
      .idle vitrine-camera-picture {
        opacity: 0.45;
      }
      /* No buttons cover these pictures. */
      vitrine-camera-picture {
        --message-place: center;
        --message-bottom: 0;
      }
      vitrine-camera-picture,
      .missing {
        position: absolute;
        inset: 0;
      }
      .missing {
        display: grid;
        place-content: center;
        padding: 8px;
        font-size: var(--ha-font-size-s);
        text-align: center;
      }
      .pin {
        all: unset;
        box-sizing: border-box;
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-end;
        border-radius: inherit;
        font-size: var(--ha-font-size-s);
        font-weight: var(--ha-font-weight-medium);
        text-shadow: 0 0 3px #000;
        cursor: pointer;
        --mdc-icon-size: 16px;
      }
      .caption {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        width: 100%;
        padding: 24px 12px 10px;
        background: linear-gradient(transparent, rgb(0 0 0 / 60%));
      }
      .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .pin:hover {
        background: rgb(255 255 255 / 8%);
      }
      .pin:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .spinner {
        position: absolute;
        top: calc(50% - 24px);
        left: calc(50% - 24px);
        box-sizing: border-box;
        width: 48px;
        height: 48px;
        border: 3px solid rgb(255 255 255 / 30%);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(1turn);
        }
      }
      .bar {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        min-height: 44px;
      }
      .time,
      .transport,
      .options {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .options {
        justify-content: flex-end;
      }
      .time .pill.clock {
        padding-inline-start: 0;
      }
      input {
        width: 80px;
        accent-color: var(--primary-color);
      }
      /* On phones, the events go below. */
      @container (max-width: ${NARROW_PX}px) {
        .layout {
          grid-template: auto auto minmax(0, 1fr) / minmax(0, 1fr);
          padding: 8px;
        }
        .live-only {
          grid-template-rows: minmax(0, 1fr) auto;
        }
        .events {
          grid-area: 3 / 1;
        }
        .control {
          padding: 6px;
        }
      }
      @container (max-width: 600px) {
        .bar {
          grid-template-columns: auto auto;
          justify-content: space-between;
        }
        .transport {
          grid-row: 2;
          grid-column: 1 / -1;
          justify-content: center;
          gap: 12px;
        }
      }
    `,
  ];
}
