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

const AGO_UNITS = [
  ["day", 86_400_000],
  ["hour", 3_600_000],
  ["minute", 60_000],
  ["second", 1_000],
] as const;

// How long ago a time was, like "5 min. ago".
export const formatAgo = (hass: HomeAssistant, at: Temporal.Instant): string => {
  const ms = Math.max(0, at.until(Temporal.Now.instant()).total("milliseconds"));
  const [unit, size] = AGO_UNITS.find(([, size]) => ms >= size) ?? AGO_UNITS[3];
  return new Intl.RelativeTimeFormat(hass.locale.language, {
    numeric: "auto",
    style: "narrow",
  }).format(-Math.floor(ms / size), unit);
};

// A day as a heading: "Today", "Yesterday" or the date.
export const formatDay = (hass: HomeAssistant, at: Temporal.Instant): string => {
  const zone = timeZone(hass);
  const days = at
    .toZonedDateTimeISO(zone)
    .toPlainDate()
    .until(Temporal.Now.plainDateISO(zone)).days;
  if (days < 0 || days > 1)
    return formatTime(hass, at, { weekday: "long", day: "numeric", month: "long" });
  const text = new Intl.RelativeTimeFormat(hass.locale.language, { numeric: "auto" }).format(
    -days,
    "day",
  );
  return text.charAt(0).toLocaleUpperCase(hass.locale.language) + text.slice(1);
};

// A short length of time, like "1m 20s".
export const formatDuration = (hass: HomeAssistant, ms: number): string => {
  const total = Math.max(1, Math.round(ms / 1000));
  const minutes = Math.floor(total / 60);
  return new Intl.DurationFormat(hass.locale.language, { style: "narrow" }).format(
    minutes ? { minutes, seconds: total % 60 } : { seconds: total },
  );
};
