import { css, html, svg } from "lit";
import type { HassEntityState, HomeAssistant } from "~/ha/hass";
import { HORIZON, type SunPosition } from "~/design/sun";
import { RING, placeAt, point } from "./compass";

// Full strength from this elevation up. Lower, the sun fades toward the horizon.
const BRIGHT = 10;

// Conditions where the sun shows. The others draw the icon in the cloud color.
const SUNNY = new Set(["sunny", "partlycloudy", "windy", "windy-variant"]);

// The parts of the path above the horizon, drawn on the ring.
export const sunPath = (path: readonly SunPosition[]) => {
  const runs: string[][] = [];
  let run: string[] | undefined;
  for (const p of path) {
    if (p.elevation < HORIZON) {
      run = undefined;
      continue;
    }
    if (!run) runs.push((run = []));
    run.push(point(p.azimuth, RING));
  }
  return runs
    .filter((r) => r.length > 1)
    .map((r) => svg`<path class="sun-path" d=${`M${r.join(" L")}`}></path>`);
};

// The sun on the ring. With a weather entity, it shows the weather's icon while the sun is up.
export const sunIcon = (opts: {
  hass: HomeAssistant;
  now: SunPosition;
  weather?: HassEntityState;
}) => {
  const { hass, now, weather } = opts;
  const up = now.elevation >= HORIZON;
  const strength = up ? 0.55 + 0.45 * Math.min(1, Math.max(0, now.elevation) / BRIGHT) : 1;
  const showWeather = up && weather;
  const tone = !up ? "below" : showWeather && !SUNNY.has(weather.state) ? "clouded" : "";
  return html`<div
    class="sun ${tone}"
    style="${placeAt(now.azimuth, RING)}; opacity: ${strength.toFixed(2)}"
  >
    ${
      showWeather
        ? html`<ha-state-icon .hass=${hass} .stateObj=${weather}></ha-state-icon>`
        : html`<ha-icon icon="mdi:weather-sunny"></ha-icon>`
    }
  </div>`;
};

export const sunStyles = css`
  .compass {
    --vitrine-sun-color: var(--amber-color, #ffc107);
  }
  .sun-path {
    fill: none;
    stroke: var(--vitrine-sun-color);
    stroke-opacity: 0.7;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sun {
    position: absolute;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 9cqw;
    height: 9cqw;
    border-radius: 50%;
    background: var(--card-background-color, white);
    color: var(--vitrine-sun-color);
    --mdc-icon-size: 7cqw;
  }
  .sun.clouded,
  .sun.below {
    color: var(--vitrine-text-secondary);
  }
  .sun.below {
    --mdc-icon-size: 5.5cqw;
  }
`;
