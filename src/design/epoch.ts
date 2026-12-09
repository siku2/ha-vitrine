declare const brand: unique symbol;

// Whole milliseconds since the Unix epoch, so Temporal accepts them.
export type EpochMs = number & { readonly [brand]: "EpochMs" };

export const epochMs = (ms: number): EpochMs => Math.round(ms) as EpochMs;

export const toEpochMs = (at: Temporal.Instant): EpochMs => at.epochMilliseconds as EpochMs;

export const toInstant = (ms: EpochMs): Temporal.Instant =>
  Temporal.Instant.fromEpochMilliseconds(ms);
