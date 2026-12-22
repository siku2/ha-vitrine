import { LitElement, css, html, nothing } from "lit";
import { type EpochMs, epochMs } from "~/design/epoch";
import { type Playback, type Span, TIME_EVENT, WAITING_EVENT } from "./footage";

// The HTMLMediaElement HAVE_FUTURE_DATA ready state.
const HAVE_FUTURE_DATA = 3;
// While playing, the video runs the clock. It only seeks when the clock jumps.
const PLAYING_DRIFT_S = 1;
const PAUSED_DRIFT_S = 0.05;

const same = (a?: Span, b?: Span): boolean => !!a && !!b && a.start === b.start && a.end === b.end;

interface Loaded {
  span: Span;
  // The time of the video's first frame.
  start: number;
}

// Plays recorded video one stretch at a time, following the dialog's clock.
export class ClipPlayer extends LitElement {
  static properties = {
    playback: { attribute: false },
    chunk: { attribute: false },
    poster: { attribute: false },
    url: { attribute: false },
    loaded: { state: true },
  };

  declare playback?: Playback;
  declare chunk?: Span;
  declare poster?: string;
  declare url?: (span: Span) => Promise<string>;
  declare loaded?: Loaded;

  private loading?: Span;
  private failed?: Span;
  private waiting = false;

  private get video(): HTMLVideoElement | null {
    return this.renderRoot.querySelector("video");
  }

  private wait(waiting: boolean): void {
    if (waiting === this.waiting) return;
    this.waiting = waiting;
    this.dispatchEvent(
      new CustomEvent(WAITING_EVENT, { detail: waiting, bubbles: true, composed: true }),
    );
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.wait(false);
  }

  private async load(span: Span): Promise<void> {
    const url = this.url;
    if (!url) return;
    this.loading = span;
    try {
      const src = await url(span);
      const video = this.video;
      if (!same(this.loading, span) || !video) return;
      video.src = src;
    } catch {
      this.fail();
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
    if (!video.seeking)
      this.dispatchEvent(
        new CustomEvent(TIME_EVENT, {
          detail: this.wall(meta.mediaTime),
          bubbles: true,
          composed: true,
        }),
      );
    video.requestVideoFrameCallback(this.onFrame);
  };

  private onPlay = (): void => {
    this.video?.requestVideoFrameCallback(this.onFrame);
  };

  protected updated(): void {
    const playback = this.playback;
    const video = this.video;
    const chunk = this.chunk;
    if (!playback || playback.at === null || !video) return;
    if (!chunk || same(chunk, this.failed)) {
      video.pause();
      this.wait(false);
      return;
    }
    const loaded = this.loaded;
    if (!loaded || !same(loaded.span, chunk)) {
      video.pause();
      if (playback.scrubbing) return this.wait(false);
      if (!same(this.loading, chunk)) void this.load(chunk);
      this.wait(playback.playing);
      return;
    }
    const playing = playback.playing && !playback.scrubbing;
    const target = (playback.at - loaded.start) / 1000;
    const drift = Math.abs(video.currentTime - target);
    if (!video.seeking && drift > (playing ? PLAYING_DRIFT_S : PAUSED_DRIFT_S))
      video.currentTime = Math.max(0, target);
    video.playbackRate = playback.speed;
    video.muted = playback.muted;
    video.volume = playback.volume;
    if (playing && video.paused && !video.ended) void video.play().catch(() => undefined);
    if (!playing && !video.paused) video.pause();
    this.wait(playing && !video.ended && (video.seeking || video.readyState < HAVE_FUTURE_DATA));
  }

  protected render() {
    const ready = !!this.loaded && same(this.loaded.span, this.chunk);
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
