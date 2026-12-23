import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import { toInstant } from "~/design/epoch";
import { KIND_ICONS, type Session, shownKinds } from "~/design/footage";
import { interactiveStyles } from "~/design/interactive";
import { tokens } from "~/design/tokens";
import type { HomeAssistant } from "~/ha/hass";
import { formatDay, formatDuration, formatTime } from "~/ha/time";
import { localize as t } from "~/i18n";
import { type FootageSource, picture } from "./source";

export class SessionPickEvent extends Event {
  constructor(readonly session: Session) {
    super("session-pick", { bubbles: true, composed: true });
  }
}

// A camera's events by day, newest first. Fires `session-pick`.
// When the element itself scrolls, it keeps the `active` event in view.
export class VitrineEventList extends LitElement {
  static properties = {
    hass: { attribute: false },
    source: { attribute: false },
    entity: {},
    sessions: { attribute: false },
    active: { attribute: false },
  };
  declare hass?: HomeAssistant;
  declare source?: FootageSource;
  declare entity?: string;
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

  private renderEvent(hass: HomeAssistant, source: FootageSource, entity: string, s: Session) {
    const kinds = shownKinds(s);
    return html`<button
      class="event interactive"
      aria-current=${s.start === this.active?.start ? "true" : nothing}
      @click=${() => this.dispatchEvent(new SessionPickEvent(s))}
    >
      <img src=${picture(source, entity, s) ?? nothing} alt="" loading="lazy" />
      <div class="text">
        <div class="kinds">
          ${kinds.map((k) => html`<ha-icon .icon=${KIND_ICONS[k]}></ha-icon>`)}
          <span>${kinds.map((k) => t(`detection.${k}`)).join(", ")}</span>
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
    const { hass, source, entity } = this;
    if (!hass || !source || !entity) return nothing;
    if (this.sessions.length === 0) return html`<p class="empty">${t("no_events")}</p>`;
    let last = "";
    return [...this.sessions].reverse().map((s) => {
      const day = formatDay(hass, toInstant(s.start));
      const heading = day === last ? nothing : html`<h3>${day}</h3>`;
      last = day;
      return html`${heading}${this.renderEvent(hass, source, entity, s)}`;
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
