import { LitElement, type PropertyValues, css, html, nothing } from "lit";
import { type EpochMs, epochMs } from "~/design/epoch";
import { type Span, nextRecording, recordingAt, sameSpan } from "~/design/footage";
import { type AsyncUrl, asyncUrl } from "~/components/async-url";
import { type Audio, playVideo } from "./audio";
import { FrameTimeEvent, WaitingEvent } from "./playback";
import { localize as t } from "~/i18n";
import { messageStyles } from "./message";

// While playing, the video runs the clock. It only seeks when the clock jumps.
const PLAYING_DRIFT_S = 1;
const PAUSED_DRIFT_S = 0.05;
// A video that follows another one catches up by playing up to this much faster or slower.
const MAX_CATCH_UP = 0.25;

// What a recorded picture shows.
export interface Frame extends Audio {
  at: EpochMs;
  playing: boolean;
  speed: number;
  scrubbing: boolean;
  // Changes when the user jumps. A failed download is tried again then.
  seeks: number;
  // Another video runs the clock.
  follows?: boolean;
}

// Where the video of a recording comes from.
export interface Clips {
  // The stretch of video to download for a time.
  chunkAt(recordings: readonly Span[], at: EpochMs): Span | undefined;
  // Downloads a chunk and returns its URL.
  load(span: Span): Promise<string>;
  prefetch(span: Span): void;
  // Frees all downloads.
  release(): void;
}

interface Loaded {
  span: Span;
  // The time of the video's first frame.
  start: number;
}

// Plays recorded video one chunk at a time and follows the clock in `frame`. Fires `frame-time`,
// `waiting-change` and `sound-blocked`.
export class VitrineClipPlayer extends LitElement {
  static properties = {
    frame: { attribute: false },
    recordings: { attribute: false },
    open: { attribute: false },
    poster: { attribute: false },
    chunk: { state: true },
    loaded: { state: true },
    failed: { state: true },
  };

  declare frame?: Frame;
  declare recordings?: readonly Span[];
  // Makes the downloads. The player frees them when it leaves the page.
  declare open?: () => Clips;
  // Shows until the video is there.
  declare poster?: AsyncUrl;
  // The chunk at the current time.
  declare chunk?: Span;
  declare loaded?: Loaded;

  private clips?: Clips;
  private loading?: Span;
  declare failed?: Span;
  // The chunk in the video element.
  private source?: Span;
  // The last one, so a failed download isn't tried again with every frame.
  private prefetched?: Span;
  private callback?: number;

  connectedCallback(): void {
    super.connectedCallback();
    this.requestUpdate();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.close();
  }

  private close(): void {
    this.clips?.release();
    this.clips = undefined;
    this.loading = this.source = this.prefetched = undefined;
    this.chunk = this.loaded = this.failed = undefined;
    this.video?.removeAttribute("src");
  }

  private get video(): HTMLVideoElement | null {
    return this.renderRoot.querySelector("video");
  }

  private wait(waiting: boolean): void {
    this.dispatchEvent(new WaitingEvent(waiting));
  }

  private async download(clips: Clips, span: Span): Promise<void> {
    this.loading = span;
    try {
      const src = await clips.load(span);
      // Only the latest download may set the video.
      if (this.loading !== span || !this.video) return;
      this.source = span;
      this.video.src = src;
    } catch {
      if (this.loading === span) this.fail(span);
    }
  }

  // Playback then goes on without a break.
  private prefetch(clips: Clips, chunk: Span): void {
    const recordings = this.recordings ?? [];
    const at = recordingAt(recordings, chunk.end)
      ? chunk.end
      : nextRecording(recordings, chunk.end)?.start;
    const next = at === undefined ? undefined : clips.chunkAt(recordings, at);
    if (!next || sameSpan(next, this.prefetched)) return;
    this.prefetched = next;
    clips.prefetch(next);
  }

  private fail(span: Span | undefined): void {
    this.failed = span;
    if (sameSpan(this.loading, span)) this.loading = undefined;
    if (sameSpan(this.loaded?.span, span)) this.loaded = undefined;
    this.wait(false);
  }

  // Exports start at the keyframe before the requested start, or where the recording starts.
  // They end right at the requested end. The video is aligned by its end.
  private onMetadata = (): void => {
    const span = this.source;
    const video = this.video;
    if (!span || !video) return;
    const start = span.end - video.duration * 1000;
    this.loaded = { span, start };
    if (sameSpan(this.loading, span)) this.loading = undefined;
    if (this.frame) video.currentTime = Math.max(0, (this.frame.at - start) / 1000);
  };

  // Frames before the chunk belong to the previous one. Their time would load it again.
  private wall(mediaTime: number): EpochMs {
    const { start = 0, span } = this.loaded ?? {};
    return epochMs(Math.max(span?.start ?? 0, start + mediaTime * 1000));
  }

  private onFrame = (_now: number, meta: VideoFrameCallbackMetadata): void => {
    const video = this.video;
    if (!video || video.paused) return;
    if (!video.seeking) this.dispatchEvent(new FrameTimeEvent(this.wall(meta.mediaTime)));
    this.callback = video.requestVideoFrameCallback(this.onFrame);
  };

  private onPlay = (): void => {
    const video = this.video;
    if (!video) return;
    if (this.callback !== undefined) video.cancelVideoFrameCallback(this.callback);
    this.callback = video.requestVideoFrameCallback(this.onFrame);
  };

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("open")) this.close();
    const { frame, chunk } = this;
    if (!frame || !this.open || !this.isConnected) return;
    const clips = (this.clips ??= this.open());
    if (changed.has("frame") && changed.get("frame")?.seeks !== frame.seeks)
      this.failed = undefined;
    // Refreshed recordings can be cut differently. The current chunk stays.
    const stays = chunk && chunk.start <= frame.at && frame.at < chunk.end;
    if (!stays) this.chunk = clips.chunkAt(this.recordings ?? [], frame.at);
  }

  protected updated(): void {
    const { frame, video, chunk, clips } = this;
    if (!frame || !video || !clips) return;
    if (!chunk || sameSpan(chunk, this.failed)) {
      video.pause();
      // Close to live, the chunk may not be complete yet.
      const soon = !chunk && !!recordingAt(this.recordings ?? [], frame.at);
      this.wait(soon && frame.playing && !frame.scrubbing);
      return;
    }
    const loaded = this.loaded;
    if (!loaded || !sameSpan(loaded.span, chunk)) {
      video.pause();
      if (frame.scrubbing) return this.wait(false);
      if (!sameSpan(this.loading, chunk)) void this.download(clips, chunk);
      this.wait(true);
      return;
    }
    // A download that is no longer wanted must not replace the video.
    this.loading = undefined;
    const playing = frame.playing && !frame.scrubbing;
    if (playing && frame.at > (chunk.start + chunk.end) / 2) this.prefetch(clips, chunk);
    const target = (frame.at - loaded.start) / 1000;
    const behind = target - video.currentTime;
    if (!video.seeking && Math.abs(behind) > (playing ? PLAYING_DRIFT_S : PAUSED_DRIFT_S))
      video.currentTime = Math.max(0, target);
    const catchUp = frame.follows ? Math.max(-MAX_CATCH_UP, Math.min(MAX_CATCH_UP, behind / 2)) : 0;
    video.playbackRate = frame.speed * (1 + catchUp);
    video.muted = frame.muted;
    video.volume = frame.volume;
    if (playing && video.paused && !video.ended) void playVideo(this, video);
    if (!playing && !video.paused) video.pause();
    this.wait(
      playing && !video.ended && (video.seeking || video.readyState < video.HAVE_FUTURE_DATA),
    );
  }

  protected render() {
    const ready = sameSpan(this.loaded?.span, this.chunk);
    return html`<video
        muted
        playsinline
        ?hidden=${!ready}
        @loadedmetadata=${this.onMetadata}
        @play=${this.onPlay}
        @error=${() => this.fail(this.source)}
      ></video>
      ${!ready && this.poster ? html`<img src=${asyncUrl(this.poster) ?? nothing} alt="" />` : nothing}
      ${sameSpan(this.failed, this.chunk) ? html`<div class="message">${t("clip.failed")}</div>` : nothing}`;
  }

  static styles = [
    messageStyles,
    css`
      :host {
        position: relative;
        display: block;
      }
      video,
      img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      [hidden] {
        display: none;
      }
    `,
  ];
}

if (!customElements.get("vitrine-clip-player"))
  customElements.define("vitrine-clip-player", VitrineClipPlayer);

declare global {
  interface HTMLElementTagNameMap {
    "vitrine-clip-player": VitrineClipPlayer;
  }
}
