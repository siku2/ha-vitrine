import type { HomeAssistant } from "./hass";

// Creating an Intl formatter is slow, and the cards use the same few all the time.
const reuse = <A extends unknown[], F>(create: (...args: A) => F): ((...args: A) => F) => {
  const created = new Map<string, F>();
  return (...args) => {
    const key = JSON.stringify(args);
    const format = created.get(key) ?? create(...args);
    created.set(key, format);
    return format;
  };
};

const timeFormat = reuse(
  (language: string | undefined, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(language, options),
);
const relativeFormat = reuse(
  (language: string, style: Intl.RelativeTimeFormatStyle) =>
    new Intl.RelativeTimeFormat(language, { numeric: "auto", style }),
);
const durationFormat = reuse(
  (language: string) => new Intl.DurationFormat(language, { style: "narrow" }),
);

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
      return timeFormat(undefined, { hour: "numeric" }).resolvedOptions().hourCycle;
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
  timeFormat(hass.locale.language, {
    ...options,
    hourCycle: hourCycle(hass),
    timeZone: timeZone(hass),
  }).format(at.epochMilliseconds);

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
  return relativeFormat(hass.locale.language, "narrow").format(-Math.floor(ms / size), unit);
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
  const text = relativeFormat(hass.locale.language, "long").format(-days, "day");
  return text.charAt(0).toLocaleUpperCase(hass.locale.language) + text.slice(1);
};

// A short length of time, like "1m 20s".
export const formatDuration = (hass: HomeAssistant, ms: number): string => {
  const duration = Temporal.Duration.from({ milliseconds: Math.max(1000, Math.round(ms)) });
  return durationFormat(hass.locale.language).format(
    duration.round({ largestUnit: "minutes", smallestUnit: "seconds" }),
  );
};
