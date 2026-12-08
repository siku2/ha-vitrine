const isMapping = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const PLAIN = /^[\w/.][\w ./:-]*$/;
const RESERVED = /^(true|false|yes|no|on|off|null|~)$/i;

const scalar = (v: unknown): string => {
  if (typeof v === "string") {
    const plain =
      PLAIN.test(v) &&
      !RESERVED.test(v) &&
      Number.isNaN(Number(v)) &&
      !v.endsWith(" ") &&
      !v.includes(": ");
    return plain ? v : JSON.stringify(v);
  }
  return v === null ? "null" : String(v);
};

const isEmpty = (v: unknown) =>
  Array.isArray(v) ? v.length === 0 : isMapping(v) && Object.keys(v).length === 0;

const lines = (value: unknown, indent: string): string[] => {
  if (Array.isArray(value)) {
    return value
      .filter((item) => item !== undefined)
      .flatMap((item) => {
        if (isEmpty(item) || !(Array.isArray(item) || isMapping(item))) {
          return [
            `${indent}- ${isEmpty(item) ? (Array.isArray(item) ? "[]" : "{}") : scalar(item)}`,
          ];
        }
        const [first = "", ...rest] = lines(item, `${indent}  `);
        return [`${indent}- ${first.trimStart()}`, ...rest];
      });
  }
  if (!isMapping(value)) return [`${indent}${scalar(value)}`];
  return Object.entries(value)
    .filter(([, v]) => v !== undefined)
    .flatMap(([k, v]) => {
      if (isEmpty(v)) return [`${indent}${k}: ${Array.isArray(v) ? "[]" : "{}"}`];
      if (Array.isArray(v) || isMapping(v)) return [`${indent}${k}:`, ...lines(v, `${indent}  `)];
      return [`${indent}${k}: ${scalar(v)}`];
    });
};

// A small YAML dump for the code view. Enough for card configs, not a general serializer.
export const toYaml = (value: unknown): string => `${lines(value, "").join("\n")}\n`;
