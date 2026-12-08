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

interface Point {
  s: string;
  lu: number;
}

const HOUR = 3_600_000;

// Wind at time `t`. Direction and speed drift slowly, with a second direction now and then.
const at = (wind: Wind, t: number) => {
  const p = PROFILES[wind];
  const drift = Math.sin(t / (2.3 * HOUR)) * 0.6 + Math.sin(t / (0.7 * HOUR)) * 0.4;
  const second = noise(t, 1) < 0.15;
  const direction = second ? p.from + 150 + (noise(t, 2) - 0.5) * 40 : p.from + drift * p.spread * 0.5 + (noise(t, 3) - 0.5) * 20;
  const wave = 0.7 + 0.3 * Math.sin(t / (1.9 * HOUR));
  const speed = Math.max(0, p.speed * wave * (0.5 + noise(t, 4)));
  const gust = speed * p.gust * (0.9 + noise(t, 5) * 0.4);
  return { direction: (Math.round(direction) + 360) % 360, speed, gust };
};

// Answers history/history_during_period for a direction, speed and gust sensor, one point every two minutes.
export const windHistory = (wind: Wind, ids: { direction: string; speed: string; gust: string }, start: string, end: string) => {
  const from = Math.ceil(Temporal.Instant.from(start).epochMilliseconds / STEP) * STEP;
  const to = Temporal.Instant.from(end).epochMilliseconds;
  const out: Record<string, Point[]> = { [ids.direction]: [], [ids.speed]: [], [ids.gust]: [] };
  for (let t = from; t <= to; t += STEP) {
    const w = at(wind, t);
    const lu = t / 1000;
    out[ids.direction]!.push({ s: String(w.direction), lu });
    out[ids.speed]!.push({ s: w.speed.toFixed(1), lu });
    out[ids.gust]!.push({ s: w.gust.toFixed(1), lu });
  }
  return out;
};

export const windNow = (wind: Wind) => at(wind, Math.floor(Temporal.Now.instant().epochMilliseconds / STEP) * STEP);
