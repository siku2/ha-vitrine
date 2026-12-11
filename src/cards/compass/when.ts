import type { HomeAssistant } from "~/ha/hass";
import { formatTime } from "~/ha/time";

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
