import { expect, test } from "vitest";
import { numericSamples } from "./history";

test("numericSamples keeps the states that are numbers", () => {
  expect(
    numericSamples([
      { state: "1.5", time: 1000 },
      { state: "unavailable", time: 2000 },
      { state: "unknown", time: 3000 },
      { state: "-2", time: 4000 },
    ]),
  ).toEqual([
    [1000, 1.5],
    [4000, -2],
  ]);
});
