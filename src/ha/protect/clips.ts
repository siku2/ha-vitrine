import { type EpochMs, epochMs } from "~/design/epoch";
import { type Span, recordingAt } from "~/design/footage";

// One video download. Protect sends about 1 MB per second of 4K video.
const CHUNK_MS = 60_000;
// The smaller chunks close to live, where a full one isn't recorded yet.
const LIVE_CHUNK_MS = 10_000;
// Downloaded clips that a player keeps for going back and forth. Each is up to about 60 MB.
const KEEP = 4;
// Several players share this many. Each one needs the current clip and the next one.
const KEEP_ALL = 8;
const KEEP_MIN = 2;

const roundOut = (start: number, end: number): Span => ({
  start: epochMs(Math.floor(start / 1000) * 1000),
  end: epochMs(Math.ceil(end / 1000) * 1000),
});

// The stretch of video that holds `at`, cut to limit the size of one download.
export const cutChunk = (
  recordings: readonly Span[],
  at: EpochMs,
  now: number,
): Span | undefined => {
  const recording = recordingAt(recordings, at);
  if (!recording) return undefined;
  const { start, end } = recording;
  if (end <= now) {
    const from = start + Math.floor((at - start) / CHUNK_MS) * CHUNK_MS;
    return roundOut(from, Math.min(end, from + CHUNK_MS));
  }
  // The start of an ongoing recording moves with every load. Its chunks follow the clock.
  for (const size of [CHUNK_MS, LIVE_CHUNK_MS]) {
    const from = Math.floor(at / size) * size;
    if (from + size <= now) return roundOut(Math.max(start, from), from + size);
  }
  return undefined;
};

interface Clip {
  url: Promise<string>;
  abort: AbortController;
  done: boolean;
}

const active = new Set<ProtectClips>();

const limit = (): number => Math.min(KEEP, Math.max(KEEP_MIN, Math.floor(KEEP_ALL / active.size)));

// The downloaded video of one player. The proxy can't serve ranges and the index comes last.
// The video element can't stream that, and one download is quicker.
export class ProtectClips {
  // The oldest ones come first.
  private clips = new Map<string, Clip>();

  // `sign` returns the signed URL of the video for a span.
  constructor(private readonly sign: (span: Span) => Promise<string>) {}

  chunkAt(recordings: readonly Span[], at: EpochMs): Span | undefined {
    return cutChunk(recordings, at, Temporal.Now.instant().epochMilliseconds);
  }

  // The video for `span`. Other downloads stop, so it gets the whole connection.
  load(span: Span): Promise<string> {
    const wanted = this.request(span);
    for (const [key, clip] of this.clips) if (clip !== wanted && !clip.done) this.drop(key, clip);
    return wanted.url;
  }

  // Downloads a chunk ahead of time.
  prefetch(span: Span): void {
    this.request(span);
  }

  // Frees all clips.
  release(): void {
    active.delete(this);
    for (const [key, clip] of this.clips) this.drop(key, clip);
  }

  private request(span: Span): Clip {
    active.add(this);
    const key = `${span.start}-${span.end}`;
    const clip = this.clips.get(key) ?? this.start(key, span);
    this.clips.delete(key);
    this.clips.set(key, clip);
    for (const [k, c] of [...this.clips].slice(0, -limit())) this.drop(k, c);
    return clip;
  }

  private start(key: string, span: Span): Clip {
    const abort = new AbortController();
    const clip: Clip = { abort, done: false, url: this.download(span, abort.signal) };
    clip.url.then(
      () => (clip.done = true),
      () => {
        if (this.clips.get(key) === clip) this.clips.delete(key);
      },
    );
    return clip;
  }

  private async download(span: Span, signal: AbortSignal): Promise<string> {
    const response = await fetch(await this.sign(span), { signal });
    if (!response.ok) throw new Error(`The video download failed with ${response.status}`);
    return URL.createObjectURL(await response.blob());
  }

  private drop(key: string, clip: Clip): void {
    this.clips.delete(key);
    clip.abort.abort();
    void clip.url.then(
      (url) => URL.revokeObjectURL(url),
      () => undefined,
    );
  }
}
