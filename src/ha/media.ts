import type { HomeAssistant } from "./hass";
import { callWS } from "./ws";

// An item of HA's media browser.
export interface MediaItem {
  title: string;
  media_content_id: string;
  thumbnail: string | null;
  children?: MediaItem[];
}

export const browseMedia = (hass: HomeAssistant, id: string): Promise<MediaItem> =>
  callWS<MediaItem>(hass, { type: "media_source/browse_media", media_content_id: id });

export const isMediaId = (id: string): boolean => id.startsWith("media-source://");

// The URL of a media item.
export const resolveMedia = async (hass: HomeAssistant, id: string): Promise<string> => {
  const { url } = await callWS<{ url: string }>(hass, {
    type: "media_source/resolve_media",
    media_content_id: id,
  });
  return hass.hassUrl(url);
};

const SIGNED = Temporal.Duration.from({ hours: 1 });
// Signs a path again this long before its signature runs out.
const MARGIN = Temporal.Duration.from({ minutes: 10 });

interface Signature {
  url: string | Promise<string>;
  renew: Temporal.Instant;
}

// Signed URLs for HA's API, for elements like images that can't send the user's token.
export class SignedUrls {
  private signatures = new Map<string, Signature>();

  // The URL itself once it's known, so images don't flicker when a view renders again.
  get(hass: HomeAssistant, path: string): string | Promise<string> {
    const now = Temporal.Now.instant();
    const cached = this.signatures.get(path);
    if (cached && Temporal.Instant.compare(now, cached.renew) < 0) return cached.url;
    for (const [p, s] of this.signatures)
      if (Temporal.Instant.compare(now, s.renew) >= 0) this.signatures.delete(p);
    const url = callWS<{ path: string }>(hass, {
      type: "auth/sign_path",
      path,
      expires: SIGNED.total("seconds"),
    }).then((r) => hass.hassUrl(r.path));
    const signature: Signature = { url, renew: now.add(SIGNED).subtract(MARGIN) };
    this.signatures.set(path, signature);
    url.then(
      (u) => (signature.url = u),
      () => {
        if (this.signatures.get(path) === signature) this.signatures.delete(path);
      },
    );
    return url;
  }
}
