import { LitElement, type PropertyValues, css, html, nothing, unsafeCSS } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import type { AsyncUrl } from "~/components/async-url";
import type { SessionPickEvent } from "~/components/event-list";
import "~/components/event-list";
import type { Chip, FilterChangeEvent } from "~/components/filter-chips";
import "~/components/filter-chips";
import { Loader } from "~/components/loader";
import { type Audio, loadAudio, saveAudio } from "~/components/player/audio";
import {
  type FrameTimeEvent,
  Playback,
  type Position,
  type WaitingEvent,
} from "~/components/player/playback";
import type { AudioChangeEvent, CropToggleEvent } from "~/components/player/player";
import "~/components/player/player";
import type { ScrubEvent, SeekEvent, SkipEvent, ZoomEvent } from "~/components/timeline";
import "~/components/timeline";
import {
  DETECTION_KINDS,
  type DetectionKind,
  type Footage,
  KIND_ICONS,
  type Session,
} from "~/design/footage";
import { type Crop, cropRatio } from "~/design/crop";
import { tokens } from "~/design/tokens";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import { type MoreInfoData, MoreInfoFailedEvent, moreInfo } from "~/ha/more-info";
import { localize as t } from "~/i18n";
import "./picture";
import { DEFAULT_RATIO, cameraRatio } from "./ratio";
import { type FootageSource, recentFootage } from "./source";

const VIEW_TAG = "vitrine-camera-view";

const HOUR = 3_600_000;
const HISTORY = Temporal.Duration.from({ hours: 48 });
const REFRESH = Temporal.Duration.from({ minutes: 1 });

// Other crops get black bars. The controls and the timeline need the space.
const MIN_RATIO = 3 / 4;
const MAX_RATIO = 5 / 2;
const LIST_PX = 300;
const GAP_PX = 16;
const PADDING_PX = 24;
// The list is next to the picture in HA's dialog and on phones in landscape. HA's bottom sheet
// is as high as the screen. There the list goes below the picture and fills it.
const WIDE = "((min-width: 871px) or ((min-width: 600px) and (max-height: 500px)))";

interface ViewState extends Position {
  entity: string;
  span: number;
  filter: ReadonlySet<DetectionKind>;
  whole: boolean;
}

interface ViewInput {
  source: FootageSource;
  crop?: Crop;
}

// HA removes the view for its settings page. Kept per dialog, and HA makes a new one each time
// it opens.
const states = new WeakMap<Element, ViewState>();

const dialogOf = (node: Element): Element | undefined => {
  const dialog = node.closest("ha-adaptive-dialog");
  if (dialog) return dialog;
  const root = node.getRootNode();
  return root instanceof ShadowRoot ? dialogOf(root.host) : undefined;
};

// Opens a camera in HA's dialog. With a `source`, it shows the recordings too and can be cropped.
export const openCamera = (
  node: HTMLElement,
  entity: string,
  source?: FootageSource,
  crop?: Crop,
): void => {
  const input: ViewInput | undefined = source && { source, crop };
  moreInfo(node, entity, input && { tag: VIEW_TAG, input });
};

// A camera with its recordings, for HA's more-info dialog.
export class VitrineCameraView extends LitElement {
  static properties = {
    hass: { attribute: false },
    stateObj: { attribute: false },
    data: { attribute: false },
    span: { state: true },
    filter: { state: true },
    audio: { state: true },
    whole: { state: true },
  };

  declare hass?: HomeAssistant;
  declare stateObj?: HassEntityState;
  declare data?: MoreInfoData<ViewInput>;
  // How much time the timeline covers, in ms.
  declare span: number;
  // The kinds of events to show. Empty shows all.
  declare filter: ReadonlySet<DetectionKind>;
  declare audio: Audio;
  // Shows the whole picture instead of the cropped one.
  declare whole: boolean;

  private entity?: string;
  private dialog?: Element;
  private ratio = DEFAULT_RATIO;
  // The ratio that HA sized the dialog for.
  private fitted?: number;
  private playback = new Playback(this);
  private wide = matchMedia(WIDE);
  private footage = new Loader<Footage>(this, REFRESH);
  // Made only when something changes. New objects would render the parts below with every frame.
  private chips: Chip<DetectionKind>[] = [];
  private thumbnail?: (session: Session) => AsyncUrl;

  constructor() {
    super();
    this.span = HOUR;
    this.filter = new Set();
    this.audio = loadAudio();
    this.whole = false;
  }

  private get source(): FootageSource | undefined {
    return this.data?.vitrine.input.source;
  }

  private get crop(): Crop | undefined {
    return this.whole ? undefined : this.data?.vitrine.input.crop;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.dialog = dialogOf(this);
    this.dialog?.addEventListener("closed", this.onClosed);
    this.wide.addEventListener("change", this.fit);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.wide.removeEventListener("change", this.fit);
    this.save();
  }

  private save(): void {
    const { dialog, entity, span, filter, whole } = this;
    if (dialog && entity)
      states.set(dialog, { ...this.playback.position, entity, span, filter, whole });
  }

  private onClosed = (e: Event): void => {
    if (e.target !== this.dialog) return;
    this.dialog?.removeEventListener("closed", this.onClosed);
    if (this.entity) this.source?.release(this.entity);
  };

  protected willUpdate(changed: PropertyValues<this>): void {
    const entity = this.stateObj?.entity_id;
    const source = this.source;
    if (changed.has("stateObj") && entity !== this.entity) this.select(entity);
    if (!entity || !source) return;
    const ratio = this.crop ? cropRatio(cameraRatio(entity), this.crop) : DEFAULT_RATIO;
    this.ratio = Math.min(Math.max(ratio, MIN_RATIO), MAX_RATIO);
    this.footage.set(recentFootage(source, entity, HISTORY));
    const footage = this.footage.value;
    if (footage !== this.playback.footage || changed.has("filter")) this.show(footage);
  }

  private show(footage: Footage | undefined): void {
    const { filter, playback } = this;
    const all = footage?.sessions ?? [];
    playback.footage = footage;
    playback.sessions =
      filter.size === 0 ? all : all.filter((s) => s.kinds.some((k) => filter.has(k)));
    // Selected kinds always show, or the user couldn't turn them off.
    const kinds = new Set([...all.flatMap((s) => s.kinds), ...filter]);
    this.chips = DETECTION_KINDS.filter((k) => kinds.has(k)).map((value) => ({
      value,
      label: t(`detection.${value}`),
      icon: KIND_ICONS[value],
    }));
  }

  private select(entity: string | undefined): void {
    this.entity = entity;
    this.thumbnail = (session) => entity && this.source?.thumbnail(entity, session);
    const last = this.dialog && states.get(this.dialog);
    const same = last?.entity === entity ? last : undefined;
    this.playback.reset(same);
    this.span = same?.span ?? HOUR;
    this.filter = same?.filter ?? new Set();
    this.whole = same?.whole ?? false;
  }

  protected performUpdate(): void {
    try {
      super.performUpdate();
    } catch (err) {
      console.error("Vitrine couldn't show the camera", err);
      this.dispatchEvent(new MoreInfoFailedEvent());
    }
  }

  protected firstUpdated(): void {
    // The stage has its height once the timeline has rendered.
    const timeline = this.renderRoot.querySelector("vitrine-timeline");
    void timeline?.updateComplete.then(this.fit);
  }

  protected updated(): void {
    if (this.fitted !== undefined && this.fitted !== this.ratio) this.fit();
  }

  // HA sizes the dialog for a picture that fills the width, with controls below. The list next
  // to the picture is given as less height for the controls.
  private fit = (): void => {
    const stage = this.renderRoot.querySelector<HTMLElement>(".stage");
    const player = this.renderRoot.querySelector("vitrine-player");
    if (!stage || !player) return;
    const ratio = this.ratio;
    this.fitted = ratio;
    const below = stage.offsetHeight - player.offsetHeight + PADDING_PX + 8;
    const beside = this.wide.matches ? 2 * PADDING_PX + LIST_PX + GAP_PX : 0;
    const tell = (type: string, detail: object) =>
      this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
    tell("camera-aspect-ratio-changed", { aspectRatio: ratio });
    tell("camera-controls-height-changed", { height: `${Math.round(below - beside / ratio)}px` });
  };

  private onKey = (e: KeyboardEvent): void => {
    const inner = e.composedPath()[0] as Element;
    if (inner.closest("ha-dropdown") || e.ctrlKey || e.metaKey || e.altKey) return;
    // The arrow keys move the volume slider.
    if (e.key.startsWith("Arrow") && inner.closest("input")) return;
    // Space presses the focused button.
    if (e.key === " " && inner.closest("button")) return;
    switch (e.key) {
      case " ":
      case "k":
        this.playback.toggle();
        break;
      case "m":
        this.setAudio({ ...this.audio, muted: !this.audio.muted });
        break;
      case "ArrowLeft":
        this.playback.skip(-1);
        break;
      case "ArrowRight":
        this.playback.skip(1);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  private setAudio(audio: Audio): void {
    this.audio = audio;
    saveAudio(audio);
  }

  // Not saved, so the sound is back the next time.
  private onSoundBlocked = (): void => {
    this.audio = { ...this.audio, muted: true };
  };

  private renderFilter() {
    if (this.chips.length < 2 && this.filter.size === 0) return nothing;
    return html`<vitrine-filter-chips
      .chips=${this.chips}
      .selected=${this.filter}
      @filter-change=${(e: FilterChangeEvent<DetectionKind>) => (this.filter = e.selected)}
    ></vitrine-filter-chips>`;
  }

  private renderEvents(hass: HomeAssistant) {
    if (!this.footage.value)
      return this.footage.failed ? html`<p>${t("footage.failed")}</p>` : nothing;
    return html`${this.renderFilter()}
      <vitrine-event-list
        .hass=${hass}
        .thumbnail=${this.thumbnail}
        .sessions=${this.playback.sessions}
        .active=${this.playback.session}
        @session-pick=${(e: SessionPickEvent) => this.playback.play(e.session.start)}
      ></vitrine-event-list>`;
  }

  protected render() {
    const { hass, entity, source, playback } = this;
    if (!hass || !entity || !source) return nothing;
    return html`<div class="layout" @keydown=${this.onKey}>
      <div class="stage">
        <vitrine-player
          .hass=${hass}
          .playback=${playback}
          .audio=${this.audio}
          .cropped=${this.data?.vitrine.input.crop ? !this.whole : undefined}
          style=${styleMap({ aspectRatio: String(this.ratio) })}
          .offline=${hass.states[entity]?.state === "unavailable"}
          @crop-toggle=${(e: CropToggleEvent) => (this.whole = !e.cropped)}
          @ratio-change=${() => this.requestUpdate()}
          @audio-change=${(e: AudioChangeEvent) => this.setAudio(e.audio)}
        >
          <vitrine-camera-picture
            .hass=${hass}
            .source=${source}
            .entity=${entity}
            .footage=${this.footage.value}
            .playback=${playback}
            .audio=${this.audio}
            .crop=${this.crop}
            @frame-time=${(e: FrameTimeEvent) => playback.follow(e.at)}
            @waiting-change=${(e: WaitingEvent) => playback.wait(e.waiting)}
            @sound-blocked=${this.onSoundBlocked}
          ></vitrine-camera-picture>
        </vitrine-player>
        <vitrine-timeline
          .hass=${hass}
          .now=${playback.now}
          .at=${playback.time}
          .span=${this.span}
          .recordings=${playback.footage?.recordings ?? []}
          .sessions=${playback.sessions}
          .active=${playback.session}
          @scrub=${(e: ScrubEvent) => playback.scrub(e.at)}
          @seek=${(e: SeekEvent) => playback.settle(e.at, e.grace)}
          @skip=${(e: SkipEvent) => playback.skip(e.direction)}
          @zoom=${(e: ZoomEvent) => (this.span = e.span)}
        ></vitrine-timeline>
      </div>
      <div class="side"><div class="pane">${this.renderEvents(hass)}</div></div>
    </div>`;
  }

  static styles = [
    tokens,
    css`
      :host {
        display: block;
      }
      .layout {
        isolation: isolate;
        display: grid;
        gap: ${GAP_PX}px;
        padding: 8px ${PADDING_PX}px max(var(--safe-area-inset-bottom, 0px), ${PADDING_PX}px);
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
      .pane {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      p {
        margin: 0;
        color: var(--vitrine-text-secondary);
      }
      /* The picture and the timeline use the full width, like the picture in HA's dialog. */
      @media not ${unsafeCSS(WIDE)} {
        .layout {
          padding-top: 0;
          padding-inline: 0;
        }
        .side {
          padding-inline: ${PADDING_PX}px;
        }
        vitrine-player {
          --player-radius: 0;
        }
        vitrine-timeline {
          --track-radius: 0;
        }
      }
      /* Not a container query, or the layout would switch while the dialog's width animates. */
      @media ${unsafeCSS(WIDE)} {
        .layout {
          grid-template-columns: minmax(0, 1fr) ${LIST_PX}px;
        }
        .side {
          position: relative;
        }
        .pane {
          position: absolute;
          inset: 0;
        }
        vitrine-event-list {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          scrollbar-color: var(--scrollbar-thumb-color) transparent;
          scrollbar-width: thin;
        }
      }
    `,
  ];
}

if (!customElements.get(VIEW_TAG)) customElements.define(VIEW_TAG, VitrineCameraView);

declare global {
  interface HTMLElementTagNameMap {
    [VIEW_TAG]: VitrineCameraView;
  }
}
