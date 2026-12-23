import { LitElement, css, html, nothing } from "lit";
import { type EpochMs, epochMs } from "~/design/epoch";
import { type Span, sameSpan } from "~/design/footage";
import { FrameTimeEvent, WaitingEvent } from "./playback";
import type { Frame } from "./source";

// The HTMLMediaElement HAVE_FUTURE_DATA ready state.
const HAVE_FUTURE_DATA = 3;
// While playing, the video runs the clock. It only seeks when the clock jumps.
const PLAYING_DRIFT_S = 1;
const PAUSED_DRIFT_S = 0.05;

// Fires when the browser only lets the video play without sound.
export class SoundBlockedEvent extends Event {
  constructor() {
    super("sound-blocked", { bubbles: true, composed: true });
  }
}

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
  };

  declare frame?: Frame;
  declare chunk?: Span;
  declare poster?: string;
  // Downloads a chunk and returns its URL.
  declare load?: (span: Span) => Promise<string>;
  declare loaded?: Loaded;

  private loading?: Span;
  private failed?: Span;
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
    try {
      const src = await this.load(span);
      if (sameSpan(this.loading, span) && this.video) this.video.src = src;
    } catch {
      // The user may have moved on to another chunk.
      if (sameSpan(this.loading, span)) this.fail();
    }
  }

  private fail(): void {
    this.failed = this.loading;
    this.loading = undefined;
    this.wait(false);
  }

  // Exports start at the keyframe before the requested start, or where the recording starts.
  // They end right at the requested end. The video is aligned by its end.
  private onMetadata = (): void => {
    const span = this.loading;
    const video = this.video;
    if (!span || !video) return;
    this.loaded = { span, start: span.end - video.duration * 1000 };
    this.loading = undefined;
  };

  private wall(mediaTime: number): EpochMs {
    return epochMs((this.loaded?.start ?? 0) + mediaTime * 1000);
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

  private async start(video: HTMLVideoElement): Promise<void> {
    try {
      await video.play();
    } catch (err) {
      // Pausing right after also ends up here.
      if (err instanceof DOMException && err.name === "NotAllowedError" && !video.muted)
        this.dispatchEvent(new SoundBlockedEvent());
    }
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
    if (playing && video.paused && !video.ended) void this.start(video);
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
        @error=${() => this.fail()}
      ></video>
      ${!ready && this.poster ? html`<img src=${this.poster} alt="" />` : nothing}`;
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
    [hidden] {
      display: none;
    }
  `;
}

if (!customElements.get("vitrine-clip-player"))
  customElements.define("vitrine-clip-player", ClipPlayer);
