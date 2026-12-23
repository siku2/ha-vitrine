import { describe, expect, it } from "vitest";
import { parseEvent } from "./titles";

const ZONE = "Pacific/Auckland";
const at = (iso: string) => Temporal.ZonedDateTime.from(`${iso}[${ZONE}]`).epochMilliseconds;

describe("parseEvent", () => {
  it("reads the start in the server's time zone and adds the duration", () => {
    const e = parseEvent("a", "12/21/26 17:30:23 1h 2m 5s Motion Event", ZONE);
    expect(e).toEqual({
      id: "a",
      start: at("2026-12-21T17:30:23"),
      end: at("2026-12-21T18:32:28"),
      kinds: ["motion"],
    });
  });

  it("maps object names to kinds", () => {
    const kinds = (text: string) => parseEvent("a", `01/02/27 03:04:05 9s ${text}`, ZONE)?.kinds;
    expect(kinds("Object Detection - Animal, Person")).toEqual(["animal", "person"]);
    expect(kinds("Object Detection - Face, Person")).toEqual(["person"]);
    expect(kinds("Object Detection - White Suv: AB123")).toEqual(["vehicle"]);
    expect(kinds("Audio Detection - Smoke, Bark")).toEqual(["audio"]);
  });

  it("skips titles it doesn't know", () => {
    expect(parseEvent("a", "21.12.2026 17:30:23 5s Motion Event", ZONE)).toBeUndefined();
    expect(parseEvent("a", "12/21/26 17:30:23 5s Doorbell", ZONE)).toBeUndefined();
  });
});
