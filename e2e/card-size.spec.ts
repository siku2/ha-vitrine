import type { Page } from "@playwright/test";
import { expect, test } from "./story";

type Config = Record<string, unknown>;
type Card = HTMLElement & {
  hass: unknown;
  getCardSize(): number;
  setConfig(config: Config): void;
};

const CONFIG = { type: "custom:vitrine-compass-card", layers: [{ type: "sun" }] };

// Adds a card like HA's masonry view, which asks for the size first. Then applies each change.
const sizes = (page: Page, width: number, changes: { width?: number; config?: Config }[] = []) =>
  page.locator("vitrine-compass-card").evaluate(
    async (story, { config, width, changes }) => {
      const card = document.createElement("vitrine-compass-card") as Card;
      card.setConfig(config);
      card.hass = (story as Card).hass;
      const estimate = card.getCardSize();
      let layouts = 0;
      card.addEventListener("card-updated", () => layouts++);
      const state = async () => {
        await new Promise((r) => setTimeout(r, 300));
        const rows = Math.ceil(card.getBoundingClientRect().height / 50);
        return { layouts, size: card.getCardSize(), rows };
      };
      card.style.width = `${width}px`;
      story.after(card);
      const states = [await state()];
      for (const to of changes) {
        if (to.config) card.setConfig(to.config);
        if (to.width) card.style.width = `${to.width}px`;
        states.push(await state());
      }
      return { estimate, states };
    },
    { config: CONFIG, width, changes },
  );

test.beforeEach(async ({ page, story }) => {
  await story("cards-compass--sun-only");
  await expect(page.locator("vitrine-compass-card .content")).toBeVisible();
});

test("asks for a new layout once when the compass is much smaller than estimated", async ({
  page,
}) => {
  const { estimate, states } = await sizes(page, 215, [{ width: 435 }, { width: 215 }]);
  expect(states[0]!.size).toBeLessThan(estimate);
  expect(states[1]!.size).toBeGreaterThan(states[0]!.size);
  for (const { layouts, size, rows } of states) {
    expect(layouts).toBe(1);
    expect(size).toBe(rows);
  }
});

test("keeps the layout when the compass has about the estimated size", async ({ page }) => {
  const { states } = await sizes(page, 425);
  expect(states[0]!.layouts).toBe(0);
});

test("updates the size when only the header changes", async ({ page }) => {
  const { states } = await sizes(page, 435, [{ config: { ...CONFIG, header: "none" } }]);
  expect(states[1]!.size).toBeLessThan(states[0]!.size);
  expect(states[1]!.size).toBe(states[1]!.rows);
});
