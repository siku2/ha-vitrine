import type { TemplateResult } from "lit";
import type { AsyncUrl } from "~/components/async-url";
import type { LoadRequest } from "~/components/loader";
import type { Frame } from "~/components/player/clip-player";
import { toEpochMs } from "~/design/epoch";
import type { Footage, Session, Span } from "~/design/footage";

// Where a camera's recordings come from, like the UniFi Protect integration.
export interface FootageSource {
  load(entity: string, range: Span): Promise<Footage>;
  thumbnail(entity: string, session: Session): AsyncUrl;
  // The recorded picture, with the events of `vitrine-clip-player`.
  recorded(
    entity: string,
    frame: Frame,
    footage: Footage | undefined,
    cropped: boolean,
  ): TemplateResult;
  // Frees the video of a camera that isn't shown anymore.
  release(entity: string): void;
}

// The footage from `length` ago until now.
export const recentFootage = (
  source: FootageSource,
  entity: string,
  length: Temporal.Duration,
): LoadRequest<Footage> => ({
  key: entity,
  load: () => {
    const now = Temporal.Now.instant();
    return source.load(entity, { start: toEpochMs(now.subtract(length)), end: toEpochMs(now) });
  },
});
