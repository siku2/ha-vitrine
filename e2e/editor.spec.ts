import type { Locator, Page } from "@playwright/test";
import { expect, test } from "./story";

// Home Assistant's text fields don't link their label to the input.
const field = (within: Page | Locator, label: string) =>
  within.locator("ha-input", { hasText: label }).locator("input");

const layers = (page: Page) => page.locator('[data-list="layers"] .item');

test("shows an invalid range at its field and keeps the editor open", async ({ page, story }) => {
  await story("cards-barometer--editor");
  await field(page, "Minimum").fill("1050");
  await field(page, "Maximum").fill("950");
  const message = "min must be less than max";
  const atField = page.locator("ha-input", { hasText: "Maximum" }).filter({ hasText: message });
  const inPreview = page.locator("ha-alert", { hasText: message });
  await expect(atField).toBeVisible();
  await expect(inPreview).toBeVisible();
  await field(page, "Maximum").fill("1060");
  await expect(atField).toHaveCount(0);
  await expect(inPreview).toHaveCount(0);
});

test("edits a camera of the wall in Home Assistant's dialog", async ({ page, story }) => {
  await story("cards-camera-wall--editor");
  await page.locator("ha-selector-object").getByRole("button", { name: "Edit" }).first().click();
  await field(page.locator("dialog-form"), "Name").fill("Porch");
  await page.locator("dialog-form").getByRole("button", { name: "Save" }).click();
  const names = page.locator("vitrine-camera-wall-card").getByText("Porch");
  await expect(names.filter({ visible: true }).first()).toBeVisible();
});

test("drags a compass layer to a new place", async ({ page, story }) => {
  await story("cards-compass--editor");
  await expect(layers(page)).toHaveText([/Wind/, /Sun/]);
  await layers(page).first().locator(".handle").dragTo(layers(page).last());
  await expect(layers(page)).toHaveText([/Sun/, /Wind/]);
});

test("uploads and clears the compass picture", async ({ page, story }) => {
  await story("cards-compass--editor");
  const picture = page.locator("vitrine-compass-card image.house");
  await expect(picture).toHaveCount(0);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 50, height: 50 } });
  await page
    .locator("ha-file-upload input[type=file]")
    .setInputFiles({ name: "house.png", mimeType: "image/png", buffer: png });
  await expect(picture).toHaveAttribute("href", /^blob:/);
  await page.getByRole("button", { name: "Clear picture" }).click();
  await expect(picture).toHaveCount(0);
});
