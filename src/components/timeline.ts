import { LitElement, css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import type { CssColor } from "~/design/color";
import { type EpochMs, epochMs, toInstant } from "~/design/epoch";
import { KIND_ICONS, type Session, type Span, kindsText, sameSession } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { EventSource } from "./event-list";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime, timeZone } from "~/ha/time";
import { localize as t } from "~/i18n";

const MINUTE = 60_000;

// Where the playhead is, from the left. Most of the rail shows the past.
const PLAYHEAD = 2 / 3;
const MIN_SPAN = 2 * MINUTE;
const MAX_SPAN = 24 * 60 * MINUTE;
const TICK_STEPS = [1, 2, 5, 10, 15, 30, 60, 120, 180, 360, 720].map((m) => m * MINUTE);
const TICK_GAP_PX = 72;
const MARKER_GAP_PX = 26;
// Pointers that move less than this tap a time instead of dragging.
const TAP_PX = 5;
// How close to a recording a release in a gap still counts as on it.
const GRACE_PX = 32;
// Scrolling sideways ends after this long without a wheel event.
const WHEEL_MS = 150;

// Recordings can have a color. Overlapping ones share the height in rows.
export interface Block extends Span {
  color?: CssColor;
  row?: number;
  rows?: number;
}

const clampSpan = (span: number): number => Math.min(MAX_SPAN, Math.max(MIN_SPAN, span));

const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;

// Fires while the user drags the timeline.
export class ScrubEvent extends Event {
  constructor(readonly at: number) {
    super("scrub");
  }
}

// Fires when the user picks a time. Recordings within `grace` ms of it count as hit.
export class SeekEvent extends Event {
  constructor(
    readonly at: number,
    readonly grace: number,
    // The event that the user picked.
    readonly session?: Session,
  ) {
    super("seek");
  }
}

// Fires when the user zooms, with the time that the timeline should cover in ms.
export class ZoomEvent extends Event {
  constructor(readonly span: number) {
    super("zoom");
  }
}

// Fires for the arrow keys, to go a short time back or forward.
export class SkipEvent extends Event {
  constructor(readonly direction: -1 | 1) {
    super("skip");
  }
}

// HA's bottom sheet follows touches in its content, except between these two events.
const holdSheet = (node: HTMLElement, hold: boolean): void => {
  const type = hold ? "slider-interaction-start" : "slider-interaction-stop";
  node.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true }));
};

interface Gesture {
  at: number;
  span: number;
  x: number;
  dist?: number;
  moved: boolean;
  // Whether it moved the time. Pinching only zooms.
  scrubbed: boolean;
}

// A horizontal timeline under a fixed playhead. Dragging moves the footage under it.
// Fires `scrub`, `seek`, `skip` and `zoom`.
export class VitrineTimeline extends LitElement {
  static properties = {
    hass: { attribute: false },
    now: { attribute: false },
    at: { attribute: false },
    span: { attribute: false },
    recordings: { attribute: false },
    sessions: { attribute: false },
    active: { attribute: false },
    source: { attribute: false },
    width: { state: true },
  };

  declare hass?: HomeAssistant;
  declare now: EpochMs;
  declare at: EpochMs;
  declare span: number;
  declare recordings: readonly Block[];
  declare sessions: readonly Session[];
  // The highlighted event.
  declare active?: Session;
  // Marks the highlighted event with its camera's color.
  declare source?: EventSource;
  declare width: number;

  private pointers = new Map<number, number>();
  private gesture?: Gesture;
  private wheel?: ReturnType<typeof setTimeout>;
  private observer = new ResizeObserver(([entry]) => {
    if (entry) this.width = entry.contentRect.width;
  });

  constructor() {
    super();
    this.width = 0;
    this.span = 60 * MINUTE;
    this.recordings = [];
    this.sessions = [];
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.observer.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer.disconnect();
    clearTimeout(this.wheel);
    if (this.pointers.size > 0) holdSheet(this, false);
    this.pointers.clear();
    this.gesture = undefined;
  }

  private x(time: number): number {
    return this.width * (PLAYHEAD + (time - this.at) / this.span);
  }

  private timeAt(x: number): number {
    return this.at + (x / this.width - PLAYHEAD) * this.span;
  }

  private seek(at: number, session?: Session): void {
    this.dispatchEvent(new SeekEvent(at, (GRACE_PX / (this.width || 1)) * this.span, session));
  }

  private zoom(span: number): void {
    this.dispatchEvent(new ZoomEvent(clampSpan(span)));
  }

  // Their middle, and how far two of them are apart.
  private fingers(): { x: number; dist?: number } {
    const xs = [...this.pointers.values()];
    const [a, b] = xs;
    return {
      x: mean(xs),
      ...(a !== undefined && b !== undefined && { dist: Math.max(1, Math.abs(a - b)) }),
    };
  }

  private snapshot(moved = false, scrubbed = false): Gesture {
    return { at: this.at, span: this.span, ...this.fingers(), moved, scrubbed };
  }

  private onDown = (e: PointerEvent): void => {
    if (e.button !== 0 || (e.target as Element).closest("button")) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    if (this.pointers.size === 0) holdSheet(this, true);
    this.pointers.set(e.pointerId, e.clientX);
    this.gesture = this.snapshot(this.gesture?.moved, this.gesture?.scrubbed);
  };

  private onMove = (e: PointerEvent): void => {
    const g = this.gesture;
    if (!g || !this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, e.clientX);
    const { x, dist } = this.fingers();
    if (g.dist && dist) {
      g.moved = true;
      this.zoom((g.span * g.dist) / dist);
      return;
    }
    const dx = x - g.x;
    if (Math.abs(dx) > TAP_PX) g.moved = true;
    if (!g.moved) return;
    g.scrubbed = true;
    this.dispatchEvent(new ScrubEvent(g.at - (dx / this.width) * g.span));
  };

  private onUp = (e: PointerEvent): void => {
    const g = this.gesture;
    if (!this.pointers.delete(e.pointerId) || !g) return;
    if (this.pointers.size > 0) {
      this.gesture = this.snapshot(true, g.scrubbed);
      return;
    }
    this.gesture = undefined;
    holdSheet(this, false);
    if (g.scrubbed) this.seek(this.at);
    // The system can take over a touch. That isn't a tap.
    else if (!g.moved && e.type === "pointerup")
      this.seek(this.timeAt(e.clientX - this.getBoundingClientRect().left));
  };

  private onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      this.zoom(this.span * Math.exp(e.deltaY * 0.002));
    } else {
      this.dispatchEvent(new ScrubEvent(this.at + (e.deltaX / this.width) * this.span));
      clearTimeout(this.wheel);
      this.wheel = setTimeout(() => this.seek(this.at), WHEEL_MS);
    }
  };

  private onKey = (e: KeyboardEvent): void => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const zoom = { "+": 0.5, "-": 2 }[e.key];
    if (e.key === "ArrowLeft") this.dispatchEvent(new SkipEvent(-1));
    else if (e.key === "ArrowRight") this.dispatchEvent(new SkipEvent(1));
    else if (zoom) this.zoom(this.span * zoom);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };

  private label(hass: HomeAssistant, time: number): string {
    const at = toInstant(epochMs(time));
    const local = at.toZonedDateTimeISO(timeZone(hass));
    const midnight = local.hour === 0 && local.minute === 0;
    return formatTime(
      hass,
      at,
      midnight ? { weekday: "short" } : { hour: "2-digit", minute: "2-digit" },
    );
  }

  private ticks(hass: HomeAssistant, from: number, to: number) {
    const step = TICK_STEPS.find((s) => (s / this.span) * this.width >= TICK_GAP_PX) ?? MAX_SPAN;
    const offset =
      toInstant(epochMs(this.at)).toZonedDateTimeISO(timeZone(hass)).offsetNanoseconds / 1e6;
    const out = [];
    for (let time = Math.ceil((from + offset) / step) * step - offset; time < to; time += step) {
      out.push(
        html`<span class="tick ${time > this.now ? "future" : ""}" style="left: ${this.x(time)}px"
          >${this.label(hass, time)}</span
        >`,
      );
    }
    return out;
  }

  private markers(from: number, to: number) {
    let last = -Infinity;
    return this.sessions
      .filter((s) => s.end >= from && s.start <= to)
      .flatMap((s) => {
        const { start, end } = s.recording ?? s;
        const x = this.x((start + end) / 2);
        if (x - last < MARKER_GAP_PX) return [];
        last = x;
        const source = this.source?.(s);
        const active = sameSession(s, this.active);
        const title = source ? `${kindsText(s)}, ${source.name}` : kindsText(s);
        return html`<button
          class="marker interactive ${active ? "active" : ""}"
          style=${styleMap({ left: `${x}px`, color: active ? source?.mark.color : undefined })}
          title=${title}
          @click=${() => this.seek(s.start, s)}
        >
          <ha-icon .icon=${KIND_ICONS[s.kinds[0]]}></ha-icon>
        </button>`;
      });
  }

  private block({ start, end, color, row = 0, rows = 1 }: Block, nowX: number) {
    const left = Math.max(0, this.x(start));
    const right = Math.min(nowX, this.x(end));
    if (right <= left) return nothing;
    const place = {
      left: `${left}px`,
      width: `${Math.max(2, right - left)}px`,
      top: `${(row / rows) * 100}%`,
      height: `${100 / rows}%`,
      background: color,
    };
    return html`<div class="recording" style=${styleMap(place)}></div>`;
  }

  protected render() {
    if (!this.width || !this.hass) return html`<div class="rail"></div>`;
    const from = this.timeAt(0);
    const to = this.timeAt(this.width);
    const nowX = Math.min(this.width, this.x(this.now));
    return html`<div
      class="rail"
      @pointerdown=${this.onDown}
      @pointermove=${this.onMove}
      @pointerup=${this.onUp}
      @pointercancel=${this.onUp}
      @lostpointercapture=${this.onUp}
      @wheel=${this.onWheel}
    >
      <div
        class="slider"
        role="slider"
        tabindex="0"
        aria-label=${t("timeline")}
        aria-valuemin="0"
        aria-valuemax=${Math.round(this.now / 1000)}
        aria-valuenow=${Math.round(this.at / 1000)}
        aria-valuetext=${formatTime(this.hass, toInstant(this.at), { timeStyle: "medium" })}
        @keydown=${this.onKey}
      ></div>
      <div class="markers">${this.markers(from, to)}</div>
      <div class="track">
        <div class="past" style="width: ${Math.max(0, nowX)}px"></div>
        ${this.recordings.filter((r) => r.end > from && r.start < to).map((r) => this.block(r, nowX))}
      </div>
      <div class="ticks">${this.ticks(this.hass, from, to)}</div>
      <div class="playhead" style="left: ${PLAYHEAD * this.width}px"></div>
    </div>`;
  }

  static styles = [
    tokens,
    interactiveStyles,
    css`
      :host {
        display: block;
        user-select: none;
        --markers: 28px;
        --marker-icon: 20px;
        --track: 10px;
        --track-radius: calc(var(--track) / 2);
      }
      /* Larger targets for fingers. */
      @media (max-width: 870px), (max-height: 500px) {
        :host {
          --markers: 40px;
          --marker-icon: 24px;
          --track: 20px;
        }
      }
      ha-icon {
        display: flex;
      }
      .rail {
        position: relative;
        height: calc(var(--markers) + var(--track) + 26px);
        overflow: hidden;
        touch-action: none;
        cursor: grab;
      }
      .slider {
        position: absolute;
        inset: 0;
        outline: none;
        border-radius: var(--ha-border-radius-md);
      }
      .slider:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .markers {
        position: absolute;
        inset: 0 0 auto;
        height: var(--markers);
      }
      .marker {
        position: absolute;
        top: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        padding: 2px;
        border-radius: 50%;
        color: var(--vitrine-text-secondary);
        --mdc-icon-size: var(--marker-icon);
      }
      .marker.active {
        color: var(--primary-color);
      }
      .track {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(var(--markers) + 4px);
        height: var(--track);
        border-radius: var(--track-radius);
        background: color-mix(in srgb, var(--vitrine-text) 8%, transparent);
      }
      .past {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: var(--track-radius);
        background: color-mix(in srgb, var(--vitrine-text) 25%, transparent);
      }
      .recording {
        position: absolute;
        border-radius: calc(var(--track) / 2);
        background: var(--primary-color);
      }
      .ticks {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(var(--markers) + var(--track) + 8px);
        font-size: var(--ha-font-size-xs);
        color: var(--vitrine-text-secondary);
      }
      .tick {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      .tick.future {
        opacity: 0.5;
      }
      .playhead {
        position: absolute;
        top: calc(var(--markers) - 2px);
        height: calc(var(--track) + 12px);
        width: 2px;
        margin-left: -1px;
        border-radius: 1px;
        background: var(--vitrine-text);
        pointer-events: none;
      }
    `,
  ];
}

if (!customElements.get("vitrine-timeline"))
  customElements.define("vitrine-timeline", VitrineTimeline);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-timeline": VitrineTimeline;
  }
}
