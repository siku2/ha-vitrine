import type { LitElement, ReactiveController } from "lit";
import { fireHaEvent } from "~/ha/events";

// The height of one row in HA's masonry view, in px.
const ROW = 50;

// A new layout can move cards, so small errors are left alone.
const TOLERANCE = 2;

// The card's height in rows. HA first asks before the card is on the page, so it gets an estimate.
// If that turns out wrong, like in a narrow stack, HA lays out the view again.
export class CardSize implements ReactiveController {
  private content?: Element;
  private measured?: number;
  // What HA used. It stays unset in views that don't ask for the size.
  private reported?: number;
  private observer = new ResizeObserver(() => this.measure());

  // `selector` is the last part of the card. The card itself may be stretched to its neighbors' height.
  constructor(
    private readonly host: LitElement,
    private readonly selector: string,
  ) {
    host.addController(this);
  }

  rows(estimate: number): number {
    return (this.reported = this.measured ?? estimate);
  }

  hostUpdated(): void {
    const content = this.host.renderRoot.querySelector(this.selector) ?? undefined;
    if (content === this.content) return;
    this.observer.disconnect();
    this.content = content;
    if (!content) return;
    this.observer.observe(content);
    // The parts above can change without the content.
    this.observer.observe(this.host);
  }

  private measure(): void {
    const card = this.content?.parentElement;
    // Hidden or removed from the page.
    if (!this.content?.checkVisibility() || !card) return;
    const { paddingBottom, borderBottomWidth } = getComputedStyle(card);
    const height =
      this.content.getBoundingClientRect().bottom -
      this.host.getBoundingClientRect().top +
      parseFloat(paddingBottom) +
      parseFloat(borderBottomWidth);
    this.measured = Math.ceil(height / ROW);
    if (this.reported === undefined || Math.abs(this.measured - this.reported) < TOLERANCE) return;
    this.reported = this.measured;
    fireHaEvent(this.host, "card-updated");
  }
}
