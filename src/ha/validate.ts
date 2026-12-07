export type Mapping = Record<string, unknown>;

export const isMapping = (value: unknown): value is Mapping =>
  typeof value === "object" && value !== null && !Array.isArray(value);

// Config errors are thrown. HA then shows the error instead of the card.
export const expect = (ok: boolean, message: string): void => {
  if (!ok) throw new Error(message);
};

export const expectType = (value: unknown, type: "string" | "number" | "boolean", path: string): void =>
  expect(typeof value === type, `${path} must be a ${type}`);

const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && value.length === 0) ||
  (isMapping(value) && Object.keys(value).length === 0);

// The config form keeps cleared fields as empty values. Removing them lets the defaults apply.
export const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.map(prune).filter((v) => !isEmpty(v));
  if (!isMapping(value)) return value;
  const out: Mapping = {};
  for (const [k, v] of Object.entries(value)) {
    const pruned = prune(v);
    if (!isEmpty(pruned)) out[k] = pruned;
  }
  return out;
};
