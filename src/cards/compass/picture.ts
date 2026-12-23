import type { HomeAssistant } from "~/ha/hass";
import { isMediaId, resolveMedia } from "~/ha/media";

// The card's picture, which can be a URL or an item from HA's media, like an uploaded picture.
export class Picture {
  url?: string;
  private id?: string;

  constructor(private readonly changed: () => void) {}

  // Tries a failed item again when `retry` is set.
  set(hass: HomeAssistant, id: string | undefined, retry = false): void {
    if (id === this.id && !(retry && id && !this.url)) return;
    this.id = id;
    if (!id || !isMediaId(id)) {
      this.url = id;
      return;
    }
    this.url = undefined;
    resolveMedia(hass, id).then(
      (url) => {
        if (this.id !== id) return;
        this.url = url;
        this.changed();
      },
      (e: unknown) => console.warn("Vitrine couldn't load the compass picture", e),
    );
  }
}
