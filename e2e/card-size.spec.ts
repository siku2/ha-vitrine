import type { Page } from "@playwright/test";
import { expect, test } from "./story";

type Card = HTMLElement & { getCardSize(): number };

// Asks for the size like HA's masonry view, then gives the card a new width.
const resize = (page: Page, width: number) =>
  page.locator("vitrine-compass-card").evaluate(async (node, px) => {
    const card = node as Card;
    const before = card.getCardSize();
    let layouts = 0;
    document.addEventListener("card-updated", () => layouts++);
    card.style.width = `${px}px`;
    await new Promise((r) => setTimeout(r, 300));
    const rows = Math.ceil(card.getBoundingClientRect().height / 50);
    return { before, layouts, size: card.getCardSize(), rows };
  }, width);

test("asks for a new layout when the compass is much smaller than estimated", async ({
  page,
  story,
}) => {
  await story("cards-compass--sun-only");
  await expect(page.locator("vitrine-compass-card .content")).toBeVisible();
  await resize(page, 435);
  const { before, layouts, size, rows } = await resize(page, 215);
  expect(layouts).toBe(1);
  expect(size).toBeLessThan(before);
  expect(Math.abs(size - rows)).toBeLessThanOrEqual(1);
});

test("keeps the layout when the compass has about the estimated size", async ({ page, story }) => {
  await story("cards-compass--sun-only");
  await expect(page.locator("vitrine-compass-card .content")).toBeVisible();
  await resize(page, 435);
  expect((await resize(page, 425)).layouts).toBe(0);
});
