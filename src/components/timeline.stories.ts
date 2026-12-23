import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { sourceFor } from "~/components/camera/protect-source";
import { recentFootage } from "~/components/camera/source";
import { epochMs, toEpochMs } from "~/design/epoch";
import { sessionAt } from "~/design/footage";
import type { ScrubEvent, SeekEvent, SkipEvent, VitrineTimeline, ZoomEvent } from "./timeline";
import "./timeline";
import { SCENES } from "~/testing/cameras/scenes";
import { cameraHass } from "~/testing/cameras/server";

const MINUTE = 60_000;

const args = { minutes: 60, recording: "events" as "events" | "continuous" };

export default {
  title: "Components/Timeline",
  args,
  argTypes: {
    minutes: { control: { type: "range", min: 2, max: 1440 } },
    recording: { control: "inline-radio", options: ["events", "continuous"] },
  },
  loaders: [
    async ({ args: a }) => ({
      footage: await recentFootage(
        sourceFor(cameraHass("en", { recording: a.recording }), SCENES[0]!.id)!,
        SCENES[0]!.id,
        Temporal.Duration.from({ hours: 48 }),
      ).load(undefined),
    }),
  ],
  render: (a, { globals, loaded: { footage } }) => {
    const now = toEpochMs(Temporal.Now.instant());
    const move = (e: Event, at: number) => {
      const timeline = e.currentTarget as VitrineTimeline;
      timeline.at = epochMs(Math.min(now, at));
      timeline.active = sessionAt(footage.sessions, timeline.at, 0);
    };
    return html`<vitrine-timeline
      .hass=${cameraHass(String(globals.language))}
      .now=${now}
      .at=${epochMs(now - 5 * MINUTE)}
      .span=${a.minutes * MINUTE}
      .recordings=${footage.recordings}
      .sessions=${footage.sessions}
      @scrub=${(e: ScrubEvent) => move(e, e.at)}
      @seek=${(e: SeekEvent) => move(e, e.at)}
      @skip=${(e: SkipEvent) =>
        move(e, (e.currentTarget as VitrineTimeline).at + e.direction * 10_000)}
      @zoom=${(e: ZoomEvent) => ((e.currentTarget as VitrineTimeline).span = e.span)}
    ></vitrine-timeline>`;
  },
} satisfies Meta<typeof args>;

export const Default: StoryObj<typeof args> = {};
