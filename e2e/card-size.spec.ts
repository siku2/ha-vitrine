import type { Page } from "@playwright/test";
import { expect, test } from "./story";

type Config = Record<string, unknown>;
type Card = HTMLElement & { getCardSize(): number; setConfig(config: Config): void };

// Asks for the size like HA's masonry view, then gives the card a new width or config.
const change = (page: Page, to: { width?: number; config?: Config }) =>
  page.locator("vitrine-compass-card").evaluate(async (node, { width, config }) => {
    const card = node as Card;
    if (config) card.setConfig(config);
    const before = card.getCardSize();
    let layouts = 0;
    document.addEventListener("card-updated", () => layouts++);
    if (width) card.style.width = `${width}px`;
    await new Promise((r) => setTimeout(r, 300));
    const rows = Math.ceil(card.getBoundingClientRect().height / 50);
    return { before, layouts, size: card.getCardSize(), rows };
  }, to);

test.beforeEach(async ({ page, story }) => {
  await story("cards-compass--sun-only");
  await expect(page.locator("vitrine-compass-card .content")).toBeVisible();
  await change(page, { width: 435 });
});

test("asks for a new layout when the compass is much smaller than estimated", async ({ page }) => {
  const { before, layouts, size, rows } = await change(page, { width: 215 });
  expect(layouts).toBe(1);
  expect(size).toBeLessThan(before);
  expect(size).toBe(rows);
});

test("keeps the layout when the compass has about the estimated size", async ({ page }) => {
  expect((await change(page, { width: 425 })).layouts).toBe(0);
});

test("updates the size when only the header changes", async ({ page }) => {
  const config = { type: "custom:vitrine-compass-card", layers: [{ type: "sun" }] };
  await change(page, { config });
  const { before, size, rows } = await change(page, { config: { ...config, header: "none" } });
  expect(size).toBeLessThan(before);
  expect(size).toBe(rows);
});
