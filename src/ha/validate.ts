export type Mapping = Record<string, unknown>;

export const isMapping = (value: unknown): value is Mapping =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Config errors are thrown. HA then shows the error instead of the card.
export const expect = (ok: boolean, message: string): void => {
  if (!ok) throw new Error(message);
};

export const expectType = (value: unknown, type: "string" | "number" | "boolean", key: string): void =>
  expect(typeof value === type, `${key} must be a ${type}`);
