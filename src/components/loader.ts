import type { ReactiveController, ReactiveControllerHost } from "lit";

export interface LoadRequest<T> {
  // A new key drops the data and loads it again.
  key: string;
  // Gets the data that the last load returned, for loading only what is new.
  load(previous: T | undefined): Promise<T>;
}

// How many keys keep their data, like the periods of a period picker.
const KEPT = 8;

// Loads data for a card and refreshes it while the card is on the page.
// A failed load keeps the last data and tries again with the next refresh.
// Going back to an earlier key shows its data right away and only loads it again when it is old.
export class Loader<T> implements ReactiveController {
  value?: T;
  failed = false;
  private request?: LoadRequest<T>;
  private loadedAt: Temporal.Instant | null = null;
  private kept = new Map<string, { value: T; loadedAt: Temporal.Instant }>();
  private timer?: ReturnType<typeof setInterval>;
  // Only the newest load may set `value`.
  private counter = 0;

  constructor(
    private readonly host: ReactiveControllerHost & HTMLElement,
    private readonly refresh: Temporal.Duration,
  ) {
    host.addController(this);
  }

  hostConnected(): void {
    this.timer = setInterval(() => void this.load(), this.refresh.total("milliseconds"));
    if (this.stale()) void this.load();
  }

  hostDisconnected(): void {
    clearInterval(this.timer);
  }

  // Call it whenever the request may change, like after a new config or `hass`.
  set(request: LoadRequest<T> | undefined): void {
    const changed = request?.key !== this.request?.key;
    this.request = request;
    if (!changed) return;
    const kept = request && this.kept.get(request.key);
    this.value = kept?.value;
    this.failed = false;
    this.loadedAt = kept?.loadedAt ?? null;
    // Drops a load that is still running for the old key.
    this.counter++;
    if (this.stale()) void this.load();
  }

  private async load(): Promise<void> {
    const request = this.request;
    if (!request || !this.host.isConnected) return;
    const id = ++this.counter;
    const loadedAt = Temporal.Now.instant();
    this.loadedAt = loadedAt;
    try {
      const value = await request.load(this.value);
      this.keep(request.key, value, loadedAt);
      if (id !== this.counter) return;
      this.value = value;
      this.failed = false;
    } catch {
      if (id !== this.counter) return;
      this.failed = true;
    }
    this.host.requestUpdate();
  }

  private stale(): boolean {
    const age = this.loadedAt?.until(Temporal.Now.instant());
    return !age || Temporal.Duration.compare(age, this.refresh) > 0;
  }

  private keep(key: string, value: T, loadedAt: Temporal.Instant): void {
    this.kept.delete(key);
    this.kept.set(key, { value, loadedAt });
    if (this.kept.size > KEPT) this.kept.delete(this.kept.keys().next().value!);
  }
}
