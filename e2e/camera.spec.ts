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

test("fills a narrow wall with the cameras and leaves room for events", async ({ page, story }) => {
  await story("cards-camera-wall--editor");
  const events = page.locator("vitrine-event-list");
  await expect(events.getByText("Person").first()).toBeAttached();
  const stage = (await page.locator(".stage").boundingBox())!;
  const tile = page.locator(".stage .tile");
  // The tiles move there first.
  await expect
    .poll(async () => {
      const [first, second] = [await tile.nth(0).boundingBox(), await tile.nth(1).boundingBox()];
      return [first!.x - stage.x, stage.x + stage.width - second!.x - second!.width].map(
        Math.round,
      );
    })
    .toEqual([0, 0]);
  expect((await events.boundingBox())!.height).toBeGreaterThan(80);
});

test("plays a recorded event", async ({ page, story }) => {
  await story("cards-camera-wall--default");
  const live = page.getByRole("button", { name: "Live" });
  await page.locator("vitrine-event-list").getByText("Person").first().click();
  await expect(page.locator("vitrine-clip-player").first()).toBeVisible();
  await live.click();
  await expect(page.locator("vitrine-clip-player")).toHaveCount(0);
});
