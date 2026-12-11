import { expect, test, vi } from "vitest";
import { Loader } from "./loader";

const host = () => {
  const el = document.createElement("div");
  document.body.append(el);
  return Object.assign(el, {
    addController: vi.fn(),
    requestUpdate: vi.fn(),
    removeController: vi.fn(),
    updateComplete: Promise.resolve(true),
  });
};

const flush = () => new Promise((r) => setTimeout(r));

test("loads when the key changes and passes the last value", async () => {
  const loader = new Loader<number>(host(), Temporal.Duration.from({ minutes: 5 }));
  const load = vi.fn(async (previous?: number) => (previous ?? 0) + 1);
  loader.set({ key: "a", load });
  await flush();
  expect(loader.value).toBe(1);
  loader.set({ key: "a", load });
  await flush();
  expect(load).toHaveBeenCalledTimes(1);
  loader.set({ key: "b", load });
  await flush();
  expect(load).toHaveBeenLastCalledWith(undefined);
});

test("keeps the last value when a load fails", async () => {
  vi.useFakeTimers();
  const loader = new Loader<number>(host(), Temporal.Duration.from({ minutes: 5 }));
  loader.hostConnected();
  let fail = false;
  loader.set({ key: "a", load: async () => (fail ? Promise.reject(new Error("offline")) : 1) });
  await vi.advanceTimersByTimeAsync(0);
  fail = true;
  await vi.advanceTimersByTimeAsync(5 * 60_000);
  expect(loader.value).toBe(1);
  expect(loader.failed).toBe(true);
  loader.hostDisconnected();
  vi.useRealTimers();
});

test("ignores a load that a newer one replaced", async () => {
  const loader = new Loader<string>(host(), Temporal.Duration.from({ minutes: 5 }));
  let resolveSlow!: (v: string) => void;
  loader.set({ key: "slow", load: () => new Promise((r) => (resolveSlow = r)) });
  loader.set({ key: "fast", load: async () => "fast" });
  await flush();
  resolveSlow("slow");
  await flush();
  expect(loader.value).toBe("fast");
});

test("shows the data of an earlier key without loading it again", async () => {
  const loader = new Loader<string>(host(), Temporal.Duration.from({ minutes: 5 }));
  const load = vi.fn(async () => "a");
  loader.set({ key: "a", load });
  await flush();
  loader.set({ key: "b", load: async () => "b" });
  await flush();
  loader.set({ key: "a", load });
  expect(loader.value).toBe("a");
  expect(load).toHaveBeenCalledTimes(1);
});
