import { LitElement, css, html, nothing } from "lit";
import { type EpochMs, epochMs } from "~/design/epoch";
import { type Span, sameSpan } from "~/design/footage";
import { playVideo } from "./audio";
import { FrameTimeEvent, WaitingEvent } from "./playback";
import { localize as t } from "~/i18n";
import type { Frame } from "./source";

// The HTMLMediaElement HAVE_FUTURE_DATA ready state.
const HAVE_FUTURE_DATA = 3;
// While playing, the video runs the clock. It only seeks when the clock jumps.
const PLAYING_DRIFT_S = 1;
const PAUSED_DRIFT_S = 0.05;

interface Loaded {
  span: Span;
  // The time of the video's first frame.
  start: number;
}

// Plays recorded video one chunk at a time and follows the clock in `frame`.
export class ClipPlayer extends LitElement {
  static properties = {
    frame: { attribute: false },
    chunk: { attribute: false },
    poster: { attribute: false },
    load: { attribute: false },
    loaded: { state: true },
    failed: { state: true },
  };

  declare frame?: Frame;
  declare chunk?: Span;
  declare poster?: string;
  // Downloads a chunk and returns its URL.
  declare load?: (span: Span) => Promise<string>;
  declare loaded?: Loaded;

  private loading?: Span;
  declare failed?: Span;
  // Counts the downloads. Only the latest one may set the video.
  private opened = 0;
  // The chunk in the video element.
  private source?: Span;
  private seeks = 0;
  private waiting = false;
  private callback?: number;

  private get video(): HTMLVideoElement | null {
    return this.renderRoot.querySelector("video");
  }

  private wait(waiting: boolean): void {
    if (waiting === this.waiting) return;
    this.waiting = waiting;
    this.dispatchEvent(new WaitingEvent(waiting));
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.wait(false);
  }

  private async open(span: Span): Promise<void> {
    if (!this.load) return;
    this.loading = span;
    const id = ++this.opened;
    try {
      const src = await this.load(span);
      if (id !== this.opened || !this.video) return;
      this.source = span;
      this.video.src = src;
    } catch {
      if (id === this.opened) this.fail(span);
    }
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

  protected willUpdate(): void {
    if (!this.frame || this.frame.seeks === this.seeks) return;
    this.seeks = this.frame.seeks;
    this.failed = undefined;
  }

  protected updated(): void {
    const frame = this.frame;
    const video = this.video;
    const chunk = this.chunk;
    if (!frame || !video) return;
    if (!chunk || sameSpan(chunk, this.failed)) {
      video.pause();
      this.wait(false);
      return;
    }
    const loaded = this.loaded;
    if (!loaded || !sameSpan(loaded.span, chunk)) {
      video.pause();
      if (frame.scrubbing) return this.wait(false);
      if (!sameSpan(this.loading, chunk)) void this.open(chunk);
      this.wait(true);
      return;
    }
    const playing = frame.playing && !frame.scrubbing;
    const target = (frame.at - loaded.start) / 1000;
    const drift = Math.abs(video.currentTime - target);
    if (!video.seeking && drift > (playing ? PLAYING_DRIFT_S : PAUSED_DRIFT_S))
      video.currentTime = Math.max(0, target);
    video.playbackRate = frame.speed;
    video.muted = frame.muted;
    video.volume = frame.volume;
    if (playing && video.paused && !video.ended) void playVideo(this, video);
    if (!playing && !video.paused) video.pause();
    this.wait(playing && !video.ended && (video.seeking || video.readyState < HAVE_FUTURE_DATA));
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
      ${!ready && this.poster ? html`<img src=${this.poster} alt="" />` : nothing}
      ${sameSpan(this.failed, this.chunk) ? html`<p>${t("clip.failed")}</p>` : nothing}`;
  }

  static styles = css`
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
    p {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: end center;
      margin: 0;
      padding-bottom: 20%;
      background: rgb(0 0 0 / 60%);
    }
    [hidden] {
      display: none;
    }
  `;
}

if (!customElements.get("vitrine-clip-player"))
  customElements.define("vitrine-clip-player", ClipPlayer);
