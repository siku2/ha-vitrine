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
