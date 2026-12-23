import type { Audio } from "./source";

const KEY = "vitrine-camera-audio";

// Starts muted, like Protect. Remembered per browser.
export const loadAudio = (): Audio => {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Audio> | null;
    if (typeof a?.volume === "number" && a.volume > 0 && a.volume <= 1)
      return { muted: a.muted !== false, volume: a.volume };
  } catch {
    // Broken or blocked storage keeps the defaults.
  }
  return { muted: true, volume: 1 };
};

export const saveAudio = (audio: Audio): void => {
  try {
    localStorage.setItem(KEY, JSON.stringify(audio));
  } catch {
    // The setting just isn't remembered.
  }
};

// Fires when the browser only lets the video play without sound.
export class SoundBlockedEvent extends Event {
  constructor() {
    super("sound-blocked", { bubbles: true, composed: true });
  }
}

declare global {
  interface HTMLElementEventMap {
    "sound-blocked": SoundBlockedEvent;
  }
}

// Plays a video and tells the player around `node` if the browser blocks its sound.
export const playVideo = async (node: HTMLElement, video: HTMLVideoElement): Promise<void> => {
  try {
    await video.play();
  } catch (err) {
    // Pausing right after also ends up here.
    if (err instanceof DOMException && err.name === "NotAllowedError" && !video.muted)
      node.dispatchEvent(new SoundBlockedEvent());
  }
};
