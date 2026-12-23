import { type TemplateResult, html } from "lit";
import { until } from "lit/directives/until.js";
import type { EpochMs } from "~/design/epoch";
import type { Footage, Session, Span } from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import { ProtectClient, isProtectCamera, sessionAt } from "~/ha/protect/client";
import "./clip-player";

export interface Audio {
  muted: boolean;
  // From 0 to 1.
  volume: number;
}

// What a recorded picture shows.
export interface Frame extends Audio {
  at: EpochMs;
  playing: boolean;
  speed: number;
  scrubbing: boolean;
  // Changes when the user jumps. A failed download is tried again then.
  seeks: number;
}

// Where a camera's recordings come from, like the UniFi Protect integration.
export interface FootageSource {
  load(entity: string, range: Span): Promise<Footage>;
  thumbnail(entity: string, session: Session): string | Promise<string> | undefined;
  // The recorded picture, with the events `frame-time` and `waiting-change`.
  recorded(entity: string, frame: Frame, footage: Footage | undefined): TemplateResult;
  // Frees what was kept for playback.
  release(): void;
}

class ProtectSource implements FootageSource {
  constructor(readonly client: ProtectClient) {}

  load(entity: string, range: Span): Promise<Footage> {
    return this.client.load(entity, range);
  }

  thumbnail(entity: string, session: Session): string | Promise<string> | undefined {
    return this.client.thumbnail(entity, session);
  }

  recorded(entity: string, frame: Frame, footage?: Footage): TemplateResult {
    const { client } = this;
    const recordings = footage?.recordings ?? [];
    const chunk = client.chunkAt(entity, recordings, frame.at);
    if (chunk && frame.playing && !frame.scrubbing && frame.at > (chunk.start + chunk.end) / 2)
      client.prefetch(entity, recordings, chunk);
    // Scrubbing shows the event's picture. The download starts when the scrub ends.
    const session = sessionAt(footage?.sessions ?? [], frame.at);
    return html`<vitrine-clip-player
      .frame=${frame}
      .chunk=${chunk}
      .poster=${session ? picture(this, entity, session) : undefined}
      .load=${(span: Span) => client.video(entity, span)}
    ></vitrine-clip-player>`;
  }

  release(): void {
    this.client.release();
  }
}

// An event's picture for a template. Empty until it's known, or without one.
export const picture = (source: FootageSource, entity: string, session: Session) => {
  const url = source.thumbnail(entity, session);
  return url instanceof Promise
    ? until(
        url.catch(() => undefined),
        undefined,
      )
    : url;
};

// All cards on the page share one, along with what it has loaded.
let protect: ProtectSource | undefined;

// The recordings of a camera. Undefined for cameras that we can't show recordings of.
export const sourceFor = (hass: HomeAssistant, entity: string): FootageSource | undefined => {
  if (!isProtectCamera(hass, entity)) return undefined;
  protect ??= new ProtectSource(new ProtectClient(hass));
  protect.client.hass = hass;
  return protect;
};
