import type { HomeAssistant } from "./hass";

// A failed websocket command. `code` is a string like "not_found" from HA, or a number for connection errors.
export class HaError extends Error {
  constructor(
    readonly code: string | number,
    message: string,
  ) {
    super(message);
    this.name = "HaError";
  }
}

interface ErrorInfo {
  code: string | number;
  message: string;
}

const isInfo = (value: unknown): value is ErrorInfo =>
  typeof value === "object" &&
  value !== null &&
  "code" in value &&
  (typeof value.code === "string" || typeof value.code === "number");

// HA rejects with `{code, message}`, or with the whole result message when the connection drops.
const toError = (err: unknown): unknown => {
  const info = isInfo(err)
    ? err
    : typeof err === "object" && err !== null && "error" in err && isInfo(err.error)
      ? err.error
      : undefined;
  return info ? new HaError(info.code, String(info.message)) : err;
};

// `hass.callWS` that fails with an `HaError`.
export const callWS = async <T>(
  hass: HomeAssistant,
  message: { type: string; [key: string]: unknown },
): Promise<T> => {
  try {
    return await hass.callWS<T>(message);
  } catch (err) {
    throw toError(err);
  }
};
