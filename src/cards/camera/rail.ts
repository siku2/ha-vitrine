import { LitElement, css, html, nothing } from "lit";
import { type EpochMs, epochMs, toInstant } from "~/design/epoch";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatTime, timeZone } from "~/ha/time";
import { localize as t } from "~/i18n";
import { KIND_ICONS, type Session, type Span } from "./footage";

const MINUTE = 60_000;

// Where the playhead is, from the left. Most of the rail shows the past.
const PLAYHEAD = 2 / 3;
export const MIN_SPAN = 2 * MINUTE;
export const MAX_SPAN = 24 * 60 * MINUTE;
const TICK_STEPS = [1, 2, 5, 10, 15, 30, 60, 120, 180, 360, 720].map((m) => m * MINUTE);
const TICK_GAP_PX = 72;
const MARKER_GAP_PX = 26;
// Pointers that move less than this tap a time instead of dragging.
const TAP_PX = 5;
const KEY_STEP = 10_000;

const clampSpan = (span: number): number => Math.min(MAX_SPAN, Math.max(MIN_SPAN, span));

const mean = (xs: number[]): number => xs.reduce((a, b) => a + b, 0) / xs.length;

interface Gesture {
  at: number;
  span: number;
  x: number;
  dist?: number;
  moved: boolean;
}

// A horizontal timeline under a fixed playhead. Dragging moves the footage under it.
// Fires `scrub` while dragging, `seek` when a time is picked and `zoom` with a new span in ms.
export class CameraRail extends LitElement {
  static properties = {
    hass: { attribute: false },
    now: { attribute: false },
    at: { attribute: false },
    span: { attribute: false },
    recordings: { attribute: false },
    sessions: { attribute: false },
    width: { state: true },
  };

  declare hass?: HomeAssistant;
  declare now: EpochMs;
  declare at: EpochMs;
  declare span: number;
  declare recordings: readonly Span[];
  declare sessions: readonly Session[];
  declare width: number;

  private pointers = new Map<number, number>();
  private gesture?: Gesture;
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
  }

  private x(time: number): number {
    return this.width * (PLAYHEAD + (time - this.at) / this.span);
  }

  private timeAt(x: number): number {
    return this.at + (x / this.width - PLAYHEAD) * this.span;
  }

  private emit(type: "scrub" | "seek" | "zoom", value: number): void {
    this.dispatchEvent(new CustomEvent(type, { detail: value }));
  }

  private snapshot(moved: boolean): Gesture {
    const xs = [...this.pointers.values()];
    const [a, b] = xs;
    return {
      at: this.at,
      span: this.span,
      x: mean(xs),
      dist: a !== undefined && b !== undefined ? Math.abs(a - b) : undefined,
      moved,
    };
  }

  private onDown = (e: PointerEvent): void => {
    if ((e.target as Element).closest("button")) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    this.pointers.set(e.pointerId, e.clientX);
    this.gesture = this.snapshot(this.gesture?.moved ?? false);
  };

  private onMove = (e: PointerEvent): void => {
    const g = this.gesture;
    if (!g || !this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, e.clientX);
    const xs = [...this.pointers.values()];
    const [a, b] = xs;
    if (g.dist && a !== undefined && b !== undefined) {
      g.moved = true;
      this.emit("zoom", clampSpan((g.span * g.dist) / Math.max(1, Math.abs(a - b))));
      return;
    }
    const dx = mean(xs) - g.x;
    if (Math.abs(dx) > TAP_PX) g.moved = true;
    if (g.moved) this.emit("scrub", g.at - (dx / this.width) * g.span);
  };

  private onUp = (e: PointerEvent): void => {
    const g = this.gesture;
    if (!this.pointers.delete(e.pointerId) || !g) return;
    if (this.pointers.size > 0) {
      this.gesture = this.snapshot(true);
      return;
    }
    this.gesture = undefined;
    const left = this.getBoundingClientRect().left;
    this.emit("seek", g.moved ? this.at : this.timeAt(e.clientX - left));
  };

  private onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      this.emit("zoom", clampSpan(this.span * Math.exp(e.deltaY * 0.002)));
    } else {
      this.emit("seek", this.at + (e.deltaX / this.width) * this.span);
    }
  };

  private onKey = (e: KeyboardEvent): void => {
    const step = { ArrowLeft: -KEY_STEP, ArrowRight: KEY_STEP }[e.key];
    const zoom = { "+": 0.5, "-": 2 }[e.key];
    if (step) this.emit("seek", this.at + step);
    else if (zoom) this.emit("zoom", clampSpan(this.span * zoom));
    else return;
    e.preventDefault();
    e.stopPropagation();
  };

  private label(time: number): string {
    const hass = this.hass;
    if (!hass) return "";
    const at = toInstant(epochMs(time));
    const local = at.toZonedDateTimeISO(timeZone(hass));
    const midnight = local.hour === 0 && local.minute === 0;
    return formatTime(
      hass,
      at,
      midnight ? { weekday: "short" } : { hour: "2-digit", minute: "2-digit" },
    );
  }

  private ticks(from: number, to: number) {
    const hass = this.hass;
    if (!hass) return nothing;
    const step = TICK_STEPS.find((s) => (s / this.span) * this.width >= TICK_GAP_PX) ?? MAX_SPAN;
    const offset =
      toInstant(epochMs(this.at)).toZonedDateTimeISO(timeZone(hass)).offsetNanoseconds / 1e6;
    const out = [];
    for (let time = Math.ceil((from + offset) / step) * step - offset; time < to; time += step) {
      out.push(
        html`<span class="tick ${time > this.now ? "future" : ""}" style="left: ${this.x(time)}px"
          >${this.label(time)}</span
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
        const x = this.x(s.start);
        if (x - last < MARKER_GAP_PX) return [];
        last = x;
        const kind = s.kinds[0] ?? "motion";
        const active = s.start <= this.at && this.at <= s.end;
        return html`<button
          class="marker ${active ? "active" : ""}"
          style="left: ${x}px"
          title=${s.kinds.map((k) => t(`detection.${k}`)).join(", ")}
          @click=${() => this.emit("seek", s.start)}
        >
          <ha-icon .icon=${KIND_ICONS[kind]}></ha-icon>
        </button>`;
      });
  }

  protected render() {
    if (!this.width || !this.hass) return html`<div class="rail"></div>`;
    const from = this.timeAt(0);
    const to = this.timeAt(this.width);
    const nowX = Math.min(this.width, this.x(this.now));
    const recordings = this.recordings
      .filter((r) => r.end > from && r.start < to)
      .map((r) => {
        const left = Math.max(0, this.x(r.start));
        const right = Math.min(nowX, this.x(r.end));
        return right > left
          ? html`<div
              class="recording"
              style="left: ${left}px; width: ${Math.max(2, right - left)}px"
            ></div>`
          : nothing;
      });
    return html`<div
      class="rail"
      role="slider"
      tabindex="0"
      aria-label=${t("timeline")}
      aria-valuetext=${formatTime(this.hass, toInstant(this.at), { timeStyle: "medium" })}
      @pointerdown=${this.onDown}
      @pointermove=${this.onMove}
      @pointerup=${this.onUp}
      @pointercancel=${this.onUp}
      @wheel=${this.onWheel}
      @keydown=${this.onKey}
    >
      <div class="markers">${this.markers(from, to)}</div>
      <div class="track">
        <div class="past" style="width: ${Math.max(0, nowX)}px"></div>
        ${recordings}
      </div>
      <div class="ticks">${this.ticks(from, to)}</div>
      <div class="playhead" style="left: ${PLAYHEAD * this.width}px"></div>
    </div>`;
  }

  static styles = [
    tokens,
    css`
      :host {
        display: block;
        user-select: none;
      }
      ha-icon {
        display: flex;
      }
      .rail {
        position: relative;
        height: 64px;
        overflow: hidden;
        touch-action: none;
        cursor: grab;
        outline: none;
        border-radius: 8px;
      }
      .rail:focus-visible {
        box-shadow: inset 0 0 0 2px var(--vitrine-focus);
      }
      .markers {
        position: absolute;
        inset: 0 0 auto;
        height: 28px;
      }
      .marker {
        position: absolute;
        top: 2px;
        transform: translateX(-50%);
        display: flex;
        padding: 2px;
        border: none;
        border-radius: 50%;
        background: none;
        color: var(--vitrine-text-secondary);
        cursor: pointer;
        --mdc-icon-size: 20px;
      }
      .marker.active {
        color: var(--primary-color);
      }
      .track {
        position: absolute;
        left: 0;
        right: 0;
        top: 32px;
        height: 10px;
      }
      .track::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 5px;
        background: color-mix(in srgb, var(--vitrine-text) 8%, transparent);
      }
      .past {
        position: absolute;
        inset: 0 auto 0 0;
        border-radius: 5px;
        background: color-mix(in srgb, var(--vitrine-text) 25%, transparent);
      }
      .recording {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 5px;
        background: var(--primary-color);
      }
      .ticks {
        position: absolute;
        left: 0;
        right: 0;
        top: 46px;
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
        top: 26px;
        bottom: 16px;
        width: 2px;
        margin-left: -1px;
        border-radius: 1px;
        background: var(--vitrine-text);
        pointer-events: none;
      }
    `,
  ];
}

if (!customElements.get("vitrine-camera-rail"))
  customElements.define("vitrine-camera-rail", CameraRail);
