// Stand-in for the HA control that custom card editors use. HA's card editor loads the real one.
// Drags the children of its first child by the element matching `handle-selector`. Sends `item-moved` like HA's.
class MockHaSortable extends HTMLElement {
  private from?: number;

  private items(): Element[] {
    return [...(this.firstElementChild?.children ?? [])];
  }

  private index(e: Event): number {
    const items = this.items();
    return items.findIndex((item) => item.contains(e.target as Node));
  }

  private down = (e: PointerEvent) => {
    const selector = this.getAttribute("handle-selector");
    const handle = selector && (e.target as Element).closest(selector);
    const i = this.index(e);
    if (!handle || i < 0) return;
    this.items()[i]!.setAttribute("draggable", "true");
  };

  private start = (e: DragEvent) => {
    this.from = this.index(e);
    e.dataTransfer?.setData("text/plain", String(this.from));
  };

  private over = (e: DragEvent) => {
    if (this.from !== undefined) e.preventDefault();
  };

  private drop = (e: DragEvent) => {
    e.preventDefault();
    const to = this.index(e);
    const from = this.from;
    this.end();
    if (from === undefined || to < 0 || from === to) return;
    this.dispatchEvent(new CustomEvent("item-moved", { detail: { oldIndex: from, newIndex: to } }));
  };

  private end = () => {
    this.from = undefined;
    for (const item of this.items()) item.removeAttribute("draggable");
  };

  connectedCallback() {
    this.addEventListener("pointerdown", this.down);
    this.addEventListener("dragstart", this.start);
    this.addEventListener("dragover", this.over);
    this.addEventListener("drop", this.drop);
    this.addEventListener("dragend", this.end);
  }
}

customElements.define("ha-sortable", MockHaSortable);
