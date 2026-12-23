import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { LitElement, html } from "lit";
import { SCENES } from "~/testing/cameras/scenes";
import { cameraHass } from "~/testing/cameras/server";
import "~/testing/cameras/stream";
import { epochMs, toEpochMs } from "~/design/epoch";
import type { Audio } from "./audio";
import { Playback } from "./playback";
import type { AudioChangeEvent } from "./player";
import "./player";

const args = { recorded: true, waiting: false, offline: false };

// The player leaves its clock and its sound to the element around it.
class PlayerDemo extends LitElement {
  static properties = {
    options: { attribute: false },
    language: {},
    audio: { state: true },
  };
  declare options: typeof args;
  declare language: string;
  declare audio: Audio;
  private playback = new Playback(this);

  constructor() {
    super();
    this.audio = { muted: false, volume: 0.6 };
  }

  protected willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (!changed.has("options")) return;
    const now = toEpochMs(Temporal.Now.instant());
    this.playback.footage = {
      recordings: [{ start: epochMs(now - 3_600_000), end: epochMs(now + 3_600_000) }],
      sessions: [],
    };
    this.playback.reset(this.options.recorded ? { at: epochMs(now - 600_000) } : {});
    this.playback.wait(this.options.waiting);
  }

  protected render() {
    return html`<vitrine-player
      .hass=${cameraHass(this.language)}
      .playback=${this.playback}
      .audio=${this.audio}
      .offline=${this.options.offline}
      @audio-change=${(e: AudioChangeEvent) => (this.audio = e.audio)}
    >
      <vitrine-fake-camera .scene=${SCENES[1]} .at=${this.playback.at}></vitrine-fake-camera>
    </vitrine-player>`;
  }
}

if (!customElements.get("vitrine-player-demo"))
  customElements.define("vitrine-player-demo", PlayerDemo);

export default {
  title: "Components/Player",
  args,
  argTypes: {
    recorded: { description: "Starts 10 minutes ago instead of live" },
    waiting: { description: "Waits for video" },
    offline: { description: "Has no live picture" },
  },
  render: (a, { globals }) =>
    html`<vitrine-player-demo
      .options=${a}
      .language=${String(globals.language)}
    ></vitrine-player-demo>`,
} satisfies Meta<typeof args>;

export const Default: StoryObj<typeof args> = {};
export const Live: StoryObj<typeof args> = { args: { recorded: false } };
