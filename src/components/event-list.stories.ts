import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { html } from "lit";
import { sourceFor } from "~/components/camera/protect-source";
import { recentFootage } from "~/components/camera/source";
import type { Session } from "~/design/footage";
import type { SessionPickEvent, VitrineEventList } from "./event-list";
import "./event-list";
import { SCENES } from "~/testing/cameras/scenes";
import { cameraHass } from "~/testing/cameras/server";

const args = { hours: 12 };

export default {
  title: "Components/Event list",
  args,
  argTypes: { hours: { control: { type: "range", min: 0, max: 48 } } },
  loaders: [
    async ({ args: a }) => {
      const source = sourceFor(cameraHass("en"), SCENES[0]!.id)!;
      const length = Temporal.Duration.from({ hours: a.hours });
      return {
        source,
        footage: await recentFootage(source, SCENES[0]!.id, length).load(undefined),
      };
    },
  ],
  render: (_, { globals, loaded: { source, footage } }) =>
    html`<vitrine-event-list
      .hass=${cameraHass(String(globals.language))}
      .thumbnail=${(s: Session) => source.thumbnail(SCENES[0]!.id, s)}
      .sessions=${footage.sessions}
      @session-pick=${(e: SessionPickEvent) =>
        ((e.currentTarget as VitrineEventList).active = e.session)}
    ></vitrine-event-list>`,
} satisfies Meta<typeof args>;

export const Default: StoryObj<typeof args> = {};
export const Empty: StoryObj<typeof args> = { args: { hours: 0 } };
