import type { ReactiveController, ReactiveControllerHost } from "lit";

export interface LoadRequest<T> {
  // A new key drops the data and loads it again.
  key: string;
  // Gets the data that the last load returned, for loading only what is new.
  load(previous: T | undefined): Promise<T>;
}

// Loads data for a card and refreshes it while the card is on the page.
// A failed load keeps the last data and tries again with the next refresh.
export class Loader<T> implements ReactiveController {
  value?: T;
  failed = false;
  private request?: LoadRequest<T>;
  private loadedAt: Temporal.Instant | null = null;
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
    const age = this.loadedAt?.until(Temporal.Now.instant());
    if (!age || Temporal.Duration.compare(age, this.refresh) > 0) void this.load();
  }

  hostDisconnected(): void {
    clearInterval(this.timer);
  }

  // Call it whenever the request may change, like after a new config or `hass`.
  set(request: LoadRequest<T> | undefined): void {
    const changed = request?.key !== this.request?.key;
    this.request = request;
    if (!changed) return;
    this.value = undefined;
    this.failed = false;
    this.loadedAt = null;
    void this.load();
  }

  private async load(): Promise<void> {
    const request = this.request;
    if (!request || !this.host.isConnected) return;
    const id = ++this.counter;
    this.loadedAt = Temporal.Now.instant();
    try {
      const value = await request.load(this.value);
      if (id !== this.counter) return;
      this.value = value;
      this.failed = false;
    } catch {
      if (id !== this.counter) return;
      this.failed = true;
    }
    this.host.requestUpdate();
  }
}
