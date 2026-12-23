import {
  AudioBufferSource,
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  Quality,
} from "mediabunny";
import type { Detection, Span } from "~/design/footage";
import { SCENES, type Scene, draw, sizeOf } from "./scenes";

export const FPS = 15;
const SAMPLE_RATE = 48_000;
const BEEP_S = 0.06;

// A beep at every full second. Each camera has its own pitch, so you hear which one plays and
// whether it's in sync.
export const beeps = (scene: Scene, { start, end }: Span): AudioBuffer => {
  const length = Math.floor(((end - start) / 1000) * SAMPLE_RATE);
  const buffer = new AudioBuffer({ length, sampleRate: SAMPLE_RATE });
  const samples = buffer.getChannelData(0);
  const pitch = 440 * 1.25 ** SCENES.indexOf(scene);
  for (let i = 0; i < length; i++) {
    const second = (start / 1000 + i / SAMPLE_RATE) % 1;
    if (second < BEEP_S) samples[i] = 0.2 * Math.sin(2 * Math.PI * pitch * second);
  }
  return buffer;
};

// The recording of a scene as an MP4 file. Like Protect's, it has its index at the end.
export const encode = async (
  scene: Scene,
  span: Span,
  detections: readonly Detection[],
  signal?: AbortSignal | null,
): Promise<ArrayBuffer> => {
  const [width, height] = sizeOf(scene);
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d")!;
  const target = new BufferTarget();
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: false }), target });
  const video = new CanvasSource(canvas, {
    codec: "vp9",
    quality: new Quality("medium"),
    latencyMode: "realtime",
  });
  const audio = new AudioBufferSource({ codec: "opus", quality: new Quality("medium") });
  output.addVideoTrack(video, { frameRate: FPS });
  output.addAudioTrack(audio);
  await output.start();
  const inside = detections.filter((d) => d.end >= span.start && d.start <= span.end);
  const length = (span.end - span.start) / 1000;
  const sound = audio.add(beeps(scene, span));
  for (let i = 0; i / FPS < length; i++) {
    if (signal?.aborted) {
      await output.cancel();
      signal.throwIfAborted();
    }
    const at = i / FPS;
    draw(ctx, width, height, scene, span.start + at * 1000, inside);
    await video.add(at, Math.min(1 / FPS, length - at));
  }
  await sound;
  await output.finalize();
  return target.buffer!;
};
