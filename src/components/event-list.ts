import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import { toInstant } from "~/design/epoch";
import { KIND_ICONS, type Session, kindsText, shownKinds } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatDay, formatDuration, formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type AsyncUrl, asyncUrl } from "./async-url";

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
  };
  declare hass?: HomeAssistant;
  declare thumbnail?: (session: Session) => AsyncUrl;
  // Oldest first.
  declare sessions: readonly Session[];
  declare active?: Session;

  constructor() {
    super();
    this.sessions = [];
  }

  // Only when another event becomes active, so the user can scroll away.
  protected updated(changed: PropertyValues<this>): void {
    if (!changed.has("active") || changed.get("active")?.start === this.active?.start) return;
    const row = this.renderRoot.querySelector<HTMLElement>("[aria-current]");
    if (!row || this.scrollHeight <= this.clientHeight) return;
    const offset = row.getBoundingClientRect().top - this.getBoundingClientRect().top;
    const top = this.scrollTop + offset - (this.clientHeight - row.offsetHeight) / 2;
    this.scrollTo({ top, behavior: "smooth" });
  }

  private renderEvent(hass: HomeAssistant, s: Session) {
    return html`<button
      class="event interactive"
      aria-current=${s.start === this.active?.start ? "true" : nothing}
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
