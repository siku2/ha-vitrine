/// <reference types="vite/client" />
import { epochMs } from "~/design/epoch";
import type { Period } from "~/design/period";
import type { Sample } from "~/ha/history";
import type { HomeAssistant } from "~/ha/hass";
import { fakeHass } from "~/testing/hass";

const STEP = 120_000;

// Deterministic noise in [0, 1) for a time and a channel. The same time always gives the same wind.
const noise = (t: number, channel: number) => {
  const x = Math.sin(Math.floor(t / STEP) * 12.9898 + channel * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export const WIND = ["calm", "breezy", "stormy"] as const;
export type Wind = (typeof WIND)[number];

const PROFILES: Record<Wind, { from: number; spread: number; speed: number; gust: number }> = {
  calm: { from: 60, spread: 70, speed: 3.5, gust: 2.2 },
  breezy: { from: 250, spread: 40, speed: 14, gust: 1.6 },
  stormy: { from: 225, spread: 25, speed: 38, gust: 1.5 },
};

const HOUR = 3_600_000;

// Wind at time `t`. Direction and speed drift slowly, with a second direction now and then.
const at = (wind: Wind, t: number) => {
  const p = PROFILES[wind];
  const drift = Math.sin(t / (2.3 * HOUR)) * 0.6 + Math.sin(t / (0.7 * HOUR)) * 0.4;
  const second = noise(t, 1) < 0.15;
  const direction = second
    ? p.from + 150 + (noise(t, 2) - 0.5) * 40
    : p.from + drift * p.spread * 0.5 + (noise(t, 3) - 0.5) * 20;
  const wave = 0.7 + 0.3 * Math.sin(t / (1.9 * HOUR));
  const speed = Math.max(0, p.speed * wave * (0.5 + noise(t, 4)));
  const gust = speed * p.gust * (0.9 + noise(t, 5) * 0.4);
  return { direction: (Math.round(direction) + 360) % 360, speed, gust };
};

const WEEK = 7 * 24 * HOUR;

// The wind every two minutes over the last week, the longest period.
const samples = (wind: Wind) => {
  const to = Math.floor(Temporal.Now.instant().epochMilliseconds / STEP) * STEP;
  const out = { direction: [] as Sample[], speed: [] as Sample[], gust: [] as Sample[] };
  for (let t = to - WEEK; t <= to; t += STEP) {
    const w = at(wind, t);
    const time = epochMs(t);
    out.direction.push([time, w.direction]);
    // Like the sensors, with one decimal.
    out.speed.push([time, Math.round(w.speed * 10) / 10]);
    out.gust.push([time, Math.round(w.gust * 10) / 10]);
  }
  return out;
};

const IDS = {
  direction: "sensor.wind_bearing",
  speed: "sensor.wind_speed",
  gust: "sensor.wind_gust",
};

export const windHass = (wind: Wind, language: string): HomeAssistant => {
  const s = samples(wind);
  const last = (k: keyof typeof s) => s[k].at(-1)![1].toFixed(1);
  return fakeHass({
    language,
    entities: [
      {
        id: IDS.direction,
        state: last("direction"),
        unit: "°",
        deviceClass: "wind_direction",
        samples: s.direction,
      },
      {
        id: IDS.speed,
        state: last("speed"),
        unit: "km/h",
        deviceClass: "wind_speed",
        samples: s.speed,
      },
      {
        id: IDS.gust,
        state: last("gust"),
        unit: "km/h",
        deviceClass: "wind_speed",
        samples: s.gust,
      },
    ],
  });
};

// An invented house seen from above, for stories without a real picture.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#7a9a5c"/>
<path d="M0 70 L100 58 L100 66 L0 78 Z" fill="#9c9486"/>
<rect x="26" y="22" width="40" height="30" fill="#b5654a"/>
<path d="M26 37 L66 37" stroke="#8a4a35" stroke-width="1.5"/>
<rect x="54" y="40" width="20" height="24" fill="#a85c43"/>
<path d="M64 40 L64 64" stroke="#8a4a35" stroke-width="1.5"/>
<rect x="30" y="25" width="14" height="9" fill="#2f3b52"/>
<rect x="47" y="25" width="14" height="9" fill="#2f3b52"/>
<rect x="18" y="56" width="22" height="10" fill="#c8b48a"/>
<circle cx="82" cy="24" r="7" fill="#4f7a3a"/>
<circle cx="14" cy="34" r="5" fill="#4f7a3a"/>
</svg>`;

const PLACEHOLDER_HOUSE = `data:image/svg+xml,${encodeURIComponent(svg)}`;

// A picture in the git-ignored scratch folder replaces the placeholder on a developer's machine.
const local = Object.values(
  import.meta.glob<string>("/scratch/house.{png,jpg,webp}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
)[0];

export const HOUSE_IMAGE = local ?? PLACEHOLDER_HOUSE;

// The config as a user writes it, before parsing.
export const windConfig = (more: { image?: string; periods?: Period[]; color?: string } = {}) => ({
  type: "custom:vitrine-wind-card",
  ...IDS,
  image: HOUSE_IMAGE,
  ...more,
});
