import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import { toInstant } from "~/design/epoch";
import { KIND_ICONS, type Session, kindsText, sameSession, shownKinds } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatDay, formatDuration, formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type AsyncUrl, asyncUrl } from "./async-url";
import { type Mark, mark, markStyles } from "./mark";

// Names where an event comes from, like its camera.
export type EventSource = (session: Session) => { name: string; mark: Mark } | undefined;

export class SessionPickEvent extends Event {
  constructor(readonly session: Session) {
    super("session-pick", { bubbles: true, composed: true });
  }
}

// Events by day, newest first. Fires `session-pick`.
// When the element itself scrolls, it keeps the `active` event in view.
export class VitrineEventList extends LitElement {
  static properties = {
    // HA replaces `hass` many times per second. The list only needs its time formats.
    hass: {
      attribute: false,
      hasChanged: (now?: HomeAssistant, old?: HomeAssistant) =>
        now?.locale !== old?.locale || now?.config !== old?.config,
    },
    thumbnail: { attribute: false },
    sessions: { attribute: false },
    active: { attribute: false },
    source: { attribute: false },
  };
  declare hass?: HomeAssistant;
  declare thumbnail?: (session: Session) => AsyncUrl;
  // Oldest first.
  declare sessions: readonly Session[];
  declare active?: Session;
  declare source?: EventSource;

  constructor() {
    super();
    this.sessions = [];
  }

  // Only when another event becomes active, so the user can scroll away.
  protected updated(changed: PropertyValues<this>): void {
    if (!changed.has("active") || sameSession(changed.get("active"), this.active)) return;
    const row = this.renderRoot.querySelector<HTMLElement>("[aria-current]");
    if (!row || this.scrollHeight <= this.clientHeight) return;
    const offset = row.getBoundingClientRect().top - this.getBoundingClientRect().top;
    const top = this.scrollTop + offset - (this.clientHeight - row.offsetHeight) / 2;
    this.scrollTo({ top, behavior: "smooth" });
  }

  private renderSource(s: Session) {
    const source = this.source?.(s);
    if (!source) return nothing;
    return html`<div class="secondary source">${mark(source.mark)}${source.name}</div>`;
  }

  private renderEvent(hass: HomeAssistant, s: Session) {
    return html`<button
      class="event interactive"
      aria-current=${sameSession(s, this.active) ? "true" : nothing}
      @click=${() => this.dispatchEvent(new SessionPickEvent(s))}
    >
      <img src=${asyncUrl(this.thumbnail?.(s)) ?? nothing} alt="" loading="lazy" />
      <div class="text">
        <div class="kinds">
          ${shownKinds(s).map((k) => html`<ha-icon .icon=${KIND_ICONS[k]}></ha-icon>`)}
          <span>${kindsText(s)}</span>
        </div>
        <div class="secondary">
          <span
            >${formatTime(hass, toInstant(s.start), { hour: "2-digit", minute: "2-digit" })}</span
          >
          <span>${formatDuration(hass, s.end - s.start)}</span>
        </div>
        ${this.renderSource(s)}
      </div>
    </button>`;
  }

  protected render() {
    const { hass } = this;
    if (!hass) return nothing;
    if (this.sessions.length === 0) return html`<p class="empty">${t("no_events")}</p>`;
    let last = "";
    return [...this.sessions].reverse().map((s) => {
      const day = formatDay(hass, toInstant(s.start));
      const heading = day === last ? nothing : html`<h3>${day}</h3>`;
      last = day;
      return html`${heading}${this.renderEvent(hass, s)}`;
    });
  }

  static styles = [
    tokens,
    interactiveStyles,
    markStyles,
    css`
      :host {
        display: block;
      }
      ha-icon {
        display: flex;
      }
      h3 {
        margin: 16px 0 4px;
        font-size: var(--ha-font-size-s);
        font-weight: var(--ha-font-weight-medium);
        color: var(--vitrine-text-secondary);
      }
      h3:first-of-type {
        margin-top: 0;
      }
      .event {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 4px;
        border-radius: var(--ha-border-radius-md);
      }
      .event[aria-current] {
        background: color-mix(in srgb, var(--primary-color) 15%, transparent);
      }
      img {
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
        margin-inline-start: 4px;
      }
      .secondary {
        display: flex;
        gap: 8px;
        font-size: var(--ha-font-size-s);
        color: var(--vitrine-text-secondary);
        font-variant-numeric: tabular-nums;
      }
      .source {
        gap: 4px;
        align-items: center;
      }
      .empty {
        margin: 0;
        color: var(--vitrine-text-secondary);
      }
    `,
  ];
}

if (!customElements.get("vitrine-event-list"))
  customElements.define("vitrine-event-list", VitrineEventList);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-event-list": VitrineEventList;
  }
}
