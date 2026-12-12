import { describe, expect, test } from "vitest";
import {
  cardConfig,
  color,
  list,
  mapping,
  number,
  oneOf,
  optional,
  period,
  set,
  string,
  variant,
} from "./index";

describe("primitives", () => {
  test("pass values of the right type", () => {
    expect(string().check("a", "name")).toBe("a");
    expect(number().check(0, "max")).toBe(0);
  });

  test("name the option in the error", () => {
    expect(() => string().check(1, "name")).toThrow("name must be text");
    expect(() => number({ min: 1 }).check(0, "max")).toThrow("max must be at least 1");
    expect(() => number({ max: 359 }).check(360, "r")).toThrow("r must be at most 359");
    expect(() => number({ integer: true }).check(2.5, "n")).toThrow("n must be a whole number");
    expect(() => oneOf(["a", "b"]).check("c", "mode")).toThrow("mode must be a or b");
  });
});

describe("list", () => {
  test("checks each item with its index", () => {
    expect(list(number()).check([1, 2], "values")).toEqual([1, 2]);
    expect(() => list(number()).check([1, "2"], "values")).toThrow("values[1] must be a number");
  });

  test("skips rows that the form added before their pending field is set", () => {
    const rows = list(mapping({ entity: string() }), { pending: "entity" });
    expect(rows.check([{ entity: "sensor.a" }, {}], "rows")).toEqual([{ entity: "sensor.a" }]);
  });
});

describe("set", () => {
  test("returns a set", () => {
    expect(set(string()).check(["a", "b"], "periods")).toEqual(new Set(["a", "b"]));
  });

  test("rejects duplicates", () => {
    expect(() => set(string()).check(["a", "a"], "periods")).toThrow(
      "periods must not contain an item twice",
    );
  });
});

describe("mapping", () => {
  const shape = { entity: string(), name: optional(string()) };

  test("requires the required keys", () => {
    expect(() => mapping(shape).check({}, "")).toThrow("entity is required");
  });

  test("rejects unknown keys", () => {
    expect(() => mapping(shape).check({ entity: "e", other: 1 }, "colors")).toThrow(
      "colors.other is not a known option",
    );
  });
});

describe("cardConfig", () => {
  const parse = cardConfig({
    entity: string(),
    periods: optional(set(string())),
    max: optional(number({ min: 1 })),
  });

  test("removes the empty values that the form leaves behind", () => {
    expect(
      parse({ type: "custom:card", entity: "e", periods: [], max: undefined, name: "" }),
    ).toEqual({
      type: "custom:card",
      entity: "e",
    });
  });

  test("drops the options HA adds to every card, and rejects other unknown ones", () => {
    const config = {
      type: "custom:card",
      entity: "e",
      grid_options: { columns: 6 },
      visibility: [],
    };
    expect(parse(config)).toEqual({ type: "custom:card", entity: "e" });
    expect(() => parse({ type: "custom:card", entity: "e", entiy: "x" })).toThrow(
      "entiy is not a known option",
    );
  });

  test("rejects a config that isn't a mapping", () => {
    expect(() => parse("card")).toThrow("Invalid configuration");
  });
});

describe("oneOf", () => {
  test("accepts numbers as text, like HA's select fields return them", () => {
    expect(oneOf([1, 2, 3]).check("2", "force")).toBe(2);
    expect(() => oneOf([1, 2]).check("4", "force")).toThrow("force must be 1 or 2");
  });
});

test("period accepts hours and days", () => {
  expect(period().check("36h", "periods[0]")).toBe("36h");
  expect(() => period().check("1w", "periods[0]")).toThrow(
    "periods[0] must be a period like 6h or 7d",
  );
});

describe("variant", () => {
  const layer = variant({ sun: { weather: optional(string()) }, wind: { speed: string() } });

  test("checks the item by its type", () => {
    expect(layer.check({ type: "wind", speed: "sensor.s" }, "layers[0]")).toEqual({
      type: "wind",
      speed: "sensor.s",
    });
    expect(() => layer.check({ type: "wind" }, "layers[0]")).toThrow("layers[0].speed is required");
  });

  test("names the types it knows", () => {
    expect(() => layer.check({ type: "moon" }, "layers[1]")).toThrow(
      "layers[1].type must be sun or wind",
    );
  });
});

test("color turns theme names into their variable and keeps CSS colors", () => {
  expect(color().check("deep-orange", "color")).toBe("var(--deep-orange-color)");
  expect(color().check("#ff8800", "color")).toBe("#ff8800");
  expect(() => color().check(3, "color")).toThrow("color must be text");
});
