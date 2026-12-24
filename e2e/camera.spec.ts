import { expect, test } from "./story";

test("shows the recordings in Home Assistant's dialog", async ({ page, story }) => {
  await story("cards-camera--dialog");
  const dialog = page.locator("ha-more-info-dialog");
  const view = dialog.locator("vitrine-camera-view");
  await expect(view).toBeVisible();
  await expect(dialog.getByText("Front door").first()).toBeVisible();
  await expect
    .poll(() =>
      view
        .locator("video")
        .first()
        .evaluate((v: HTMLVideoElement) => v.videoWidth),
    )
    .toBeGreaterThan(0);
});

test("plays a recorded event", async ({ page, story }) => {
  await story("cards-camera-wall--default");
  const live = page.getByRole("button", { name: "Live" });
  await page.locator("vitrine-event-list").getByText("Person").first().click();
  await expect(page.locator("vitrine-clip-player").first()).toBeVisible();
  await live.click();
  await expect(page.locator("vitrine-clip-player")).toHaveCount(0);
});
