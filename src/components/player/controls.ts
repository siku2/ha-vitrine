import { type TemplateResult, css, html, nothing } from "lit";
import type { Icon } from "~/design/icon";
import { localize as t } from "~/i18n";
import type { Audio } from "./audio";
import { type Playback, SPEEDS } from "./playback";

const volumeIcon = ({ muted, volume }: Audio): Icon => {
  if (muted) return "mdi:volume-off";
  if (volume < 1 / 3) return "mdi:volume-low";
  return volume < 2 / 3 ? "mdi:volume-medium" : "mdi:volume-high";
};

// A disabled button keeps the focus. The keyboard shortcuts need it.
export const controlButton = (
  icon: Icon,
  label: string,
  action: () => void,
  { extra = "", disabled = false } = {},
): TemplateResult =>
  html`<button
    class="control interactive ${extra}"
    title=${label}
    aria-label=${label}
    aria-disabled=${disabled ? "true" : nothing}
    @click=${action}
  >
    <ha-icon .icon=${icon}></ha-icon>
  </button>`;

export const transportControls = (playback: Playback): TemplateResult => {
  const playing = playback.playing;
  return html`${controlButton("mdi:skip-previous", t("previous_event"), () => playback.jump(-1))}
  ${controlButton("mdi:rewind-10", t("skip_back"), () => playback.skip(-1), {
    disabled: playback.skipTarget(-1) === undefined,
  })}
  ${controlButton(
    playing ? "mdi:pause" : "mdi:play",
    playing ? t("pause") : t("play"),
    () => playback.toggle(),
    { extra: "main" },
  )}
  ${controlButton("mdi:fast-forward-10", t("skip_forward"), () => playback.skip(1), {
    disabled: playback.skipTarget(1) === undefined,
  })}
  ${controlButton("mdi:skip-next", t("next_event"), () => playback.jump(1))}`;
};

export const speedControl = (
  playback: Playback,
  onMenu?: (open: boolean) => void,
): TemplateResult =>
  html`<ha-dropdown
    placement="top-end"
    @wa-show=${() => onMenu?.(true)}
    @wa-hide=${() => onMenu?.(false)}
    @wa-select=${(e: CustomEvent<{ item: { value?: string } }>) =>
      playback.setSpeed(Number(e.detail.item.value))}
  >
    <button
      slot="trigger"
      class="pill interactive"
      title=${t("playback_speed")}
      aria-label=${`${t("playback_speed")}: ${playback.speed}x`}
    >
      <ha-icon icon="mdi:speedometer"></ha-icon>${playback.speed}x
    </button>
    ${SPEEDS.map(
      (s) =>
        html`<ha-dropdown-item .value=${String(s)} .selected=${s === playback.speed}>
          ${s}x
        </ha-dropdown-item>`,
    )}
  </ha-dropdown>`;

export const volumeControls = (
  audio: Audio,
  set: (audio: Audio) => void,
  { disabled = false } = {},
): TemplateResult => {
  const onVolume = (e: Event) => {
    const volume = Number((e.target as HTMLInputElement).value);
    // Keeps the last volume for turning the sound back on.
    set(volume === 0 ? { ...audio, muted: true } : { muted: false, volume });
  };
  return html`<input
      type="range"
      min="0"
      max="1"
      step="0.05"
      aria-label=${t("volume")}
      ?disabled=${disabled}
      .value=${String(audio.muted ? 0 : audio.volume)}
      @input=${onVolume}
    />
    ${controlButton(
      volumeIcon(audio),
      audio.muted ? t("unmute") : t("mute"),
      () => !disabled && set({ ...audio, muted: !audio.muted }),
      { disabled },
    )}`;
};

// The shortcuts of video apps. Returns whether it used the key.
export const playbackKey = (e: KeyboardEvent, playback: Playback, mute: () => void): boolean => {
  const inner = e.composedPath()[0] as Element;
  if (inner.closest("ha-dropdown") || e.ctrlKey || e.metaKey || e.altKey) return false;
  // The arrow keys move the volume slider.
  if (e.key.startsWith("Arrow") && inner.closest("input")) return false;
  // Space presses the focused button.
  if (e.key === " " && inner.closest("button")) return false;
  if (e.key === " " || e.key === "k") playback.toggle();
  else if (e.key === "m") mute();
  else if (e.key === "ArrowLeft") playback.skip(-1);
  else if (e.key === "ArrowRight") playback.skip(1);
  else return false;
  e.preventDefault();
  return true;
};

export const controlStyles = css`
  .control {
    display: flex;
    padding: 10px;
    border-radius: 50%;
  }
  .control[aria-disabled] {
    opacity: 0.35;
    cursor: default;
  }
  input[type="range"]:disabled {
    opacity: 0.35;
  }
  .pill {
    display: flex;
    align-items: center;
    gap: 4px;
    height: 28px;
    padding: 0 10px;
    border-radius: var(--ha-border-radius-pill);
    font-size: var(--ha-font-size-s);
    font-weight: var(--ha-font-weight-medium);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    --mdc-icon-size: 18px;
  }
  .pill.live {
    color: #fff;
    background: var(--error-color);
  }
  /* Phones and tablets set the volume with their buttons. The mute button is enough there. */
  @media not ((hover: hover) and (pointer: fine)) {
    input[type="range"] {
      display: none;
    }
  }
`;
