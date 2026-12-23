import { expect, test } from "vitest";
import { cardConfig, number, optional, record, string } from "~/schema";
import { configForm, field } from "./form";

const parse = cardConfig({
  entity: string(),
  max: optional(number({ min: 1 })),
  limits: optional(record(["max"], number({ max: 5 }))),
});

const entity = field("entity", {}, "editor.camera");
const max = field("max", {}, "editor.max", "editor.range_helper");
const nested = field("max", {}, "editor.max");
const form = () =>
  configForm(
    [
      entity,
      { name: "", type: "expandable", flatten: true, schema: [max] },
      { name: "limits", type: "expandable", schema: [nested] },
    ],
    parse,
  );

test("shows value errors at their field and keeps the editor open", () => {
  const f = form();
  const helper = f.computeHelper(max);
  f.assertConfig({ type: "custom:card", max: 0 });
  expect(f.computeHelper(entity)).toBe("Camera is required");
  expect(f.computeHelper(max)).toMatch(/must be at least 1$/);
  expect(f.computeHelper(nested)).toBeUndefined();
  f.assertConfig({ type: "custom:card", entity: "e", max: 2, limits: { max: 9 } });
  expect(f.computeHelper(max)).toBe(helper);
  expect(f.computeHelper(nested)).toMatch(/must be at most 5$/);
});

test("rejects configs that the form can't show, also after a value error", () => {
  expect(() => form().assertConfig({ type: "custom:card", other: 1 })).toThrow("other");
  expect(() => form().assertConfig({ type: "custom:card", max: 0, limits: "x" })).toThrow("limits");
  // The card itself rejects both kinds.
  expect(() => parse({ type: "custom:card" })).toThrow("entity is required");
});
