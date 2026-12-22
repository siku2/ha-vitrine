import type { HomeAssistant } from "./hass";

// The user profile picks the browser's or the server's time zone.
export const timeZone = (hass: HomeAssistant): string =>
  hass.locale.time_zone === "server" ? hass.config.time_zone : Temporal.Now.timeZoneId();

// `language` leaves the clock to the HA language.
const hourCycle = (hass: HomeAssistant): Intl.DateTimeFormatOptions["hourCycle"] => {
  switch (hass.locale.time_format) {
    case "12":
      return "h12";
    case "24":
      return "h23";
    case "system":
      return new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hourCycle;
    case "language":
      return undefined;
  }
};

// Formats in the time zone, clock and language of the user's HA profile.
export const formatTime = (
  hass: HomeAssistant,
  at: Temporal.Instant,
  options: Intl.DateTimeFormatOptions,
): string =>
  at.toLocaleString(hass.locale.language, {
    ...options,
    hourCycle: hourCycle(hass),
    timeZone: timeZone(hass),
  });

const NEAR = Temporal.Duration.from({ hours: 12 });

// A time of day. Times further away also name the weekday.
export const formatWhen = (hass: HomeAssistant, at: Temporal.Instant): string => {
  const near = Temporal.Duration.compare(at.until(Temporal.Now.instant()).abs(), NEAR) < 0;
  return formatTime(hass, at, {
    ...(near ? {} : { weekday: "short" }),
    hour: "2-digit",
    minute: "2-digit",
  });
};
