import { type TemplateResult, html } from "lit";
import type { Frame } from "~/components/player/clip-player";
import "~/components/player/clip-player";
import { type Footage, sessionAt } from "~/design/footage";
import type { HomeAssistant } from "~/ha/hass";
import { PRE_MS, ProtectClient, hasRecordings } from "~/ha/protect/client";
import type { FootageSource } from "./source";

class ProtectSource extends ProtectClient implements FootageSource {
  recorded(
    entity: string,
    frame: Frame,
    footage: Footage | undefined,
    cropped: boolean,
  ): TemplateResult {
    // Protect cuts its thumbnails around the detection. The crop is for the whole picture.
    const session = cropped ? undefined : sessionAt(footage?.sessions ?? [], frame.at, PRE_MS);
    return html`<vitrine-clip-player
      .frame=${frame}
      .recordings=${footage?.recordings}
      .clips=${this.clips(entity)}
      .poster=${session && this.thumbnail(entity, session)}
    ></vitrine-clip-player>`;
  }
}

// All cards on the page share one, along with what it has loaded.
let protect: ProtectSource | undefined;

// The recordings of a camera. Undefined for cameras that we can't show recordings of.
export const sourceFor = (hass: HomeAssistant, entity: string): FootageSource | undefined => {
  if (!hasRecordings(hass, entity)) return undefined;
  protect ??= new ProtectSource(hass);
  protect.hass = hass;
  return protect;
};
