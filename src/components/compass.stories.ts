import type { Meta, StoryObj } from "@storybook/web-components-vite";
import { LitElement, css, html } from "lit";
import { HOUSE_IMAGE } from "~/cards/wind/fixtures";
import { rose, roseStyles } from "~/cards/wind/rose";
import { buildRose } from "~/cards/wind/wind";
import { sunPath, sunPosition } from "~/design/sun";
import { fakeHass } from "~/testing/hass";
import { tokens } from "~/design/tokens";
import { SIZE, compass, compassStyles } from "./compass";
import { sunIcon, sunPath as sunPathLayer, sunStyles } from "./compass-sun";

// Wind mostly from the west, with some from the north-east.
const WIND = buildRose(
  Array.from({ length: 400 }, (_, i) => {
    const east = i % 5 === 0;
    const direction = (east ? 50 : 255) + ((i * 37) % 60) - 30;
    return { direction: (direction + 360) % 360, speed: ((i * 13) % 30) + 1, duration: 1 };
  }),
  [1, 12, 29],
)!;

const WEATHER = ["none", "sunny", "partlycloudy", "cloudy", "rainy", "snowy", "fog"] as const;

const MONTHS = ["March", "June", "September", "December"] as const;
const MONTH_NUMBER = { March: 3, June: 6, September: 9, December: 12 };

const args = {
  month: "June" as (typeof MONTHS)[number],
  // Local solar time.
  hour: 16,
  latitude: 47,
  weather: "none" as (typeof WEATHER)[number],
  wind: true,
  image: true,
};

type Args = typeof args;

const HASS = fakeHass({ language: "en", entities: [{ id: "sun.sun", state: "above_horizon" }] });

class CompassSketch extends LitElement {
  static properties = { args: { attribute: false } };
  declare args: Args;

  static styles = [
    tokens,
    compassStyles,
    roseStyles,
    sunStyles,
    css`
      :host {
        display: block;
        max-width: 320px;
        --vitrine-wind-color: var(--blue-color, #2196f3);
        --vitrine-wind-band-base: var(--card-background-color, white);
      }
      svg {
        display: block;
      }
    `,
  ];

  protected render() {
    const a = this.args;
    const place = { latitude: a.latitude, longitude: 0 };
    const month = String(MONTH_NUMBER[a.month]).padStart(2, "0");
    const at = Temporal.Instant.from(`2026-${month}-21T00:00:00Z`).add({
      minutes: Math.round(a.hour * 60),
    });
    const now = sunPosition(at, place);
    const weather =
      a.weather === "none"
        ? undefined
        : { ...HASS.states["sun.sun"]!, entity_id: "weather.home", state: a.weather };
    return html`<div class="compass">
      <svg viewBox="0 0 ${SIZE} ${SIZE}">
        ${compass({
          image: a.image ? HOUSE_IMAGE : undefined,
          imageRotation: 0,
          labels: ["N", "E", "S", "W"],
          layers: [
            a.wind
              ? rose({
                  data: WIND,
                  current: 260,
                  onImage: a.image,
                  formatShare: (s) => `${Math.round(s * 100)} %`,
                })
              : null,
            sunPathLayer(sunPath(at, place)),
          ],
        })}
      </svg>
      ${sunIcon({ hass: HASS, now, ...(weather ? { weather } : {}) })}
    </div>`;
  }
}

if (!customElements.get("vitrine-compass-sketch"))
  customElements.define("vitrine-compass-sketch", CompassSketch);

export default {
  title: "Components/Compass",
  args,
  argTypes: {
    month: { control: "inline-radio", options: MONTHS },
    hour: { control: { type: "range", min: 0, max: 24, step: 0.25 } },
    latitude: { control: { type: "range", min: -70, max: 70, step: 1 } },
    weather: { control: "select", options: WEATHER, description: "Condition of a weather entity" },
    wind: { description: "Show the wind rose below the sun" },
    image: { description: "Show the house below the compass" },
  },
  render: (args) =>
    html`<ha-card style="padding: 16px">
      <vitrine-compass-sketch .args=${args}></vitrine-compass-sketch>
    </ha-card>`,
} satisfies Meta<Args>;

export const Sun: Story = {};

export const Cloudy: Story = { args: { weather: "cloudy" } };

export const Night: Story = { args: { hour: 23 } };

export const PolarDay: Story = { args: { latitude: 70, wind: false } };

type Story = StoryObj<Args>;
