export type Shape = Record<string, unknown>;

export const isObject = (value: unknown): value is Shape =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Config errors are thrown. HA then shows the error instead of the card.
export const expect = (ok: boolean, message: string): void => {
  if (!ok) throw new Error(message);
};

export const optional = (value: unknown, type: "string" | "number" | "boolean", key: string): void =>
  expect(value === undefined || typeof value === type, `${key} must be a ${type}`);
