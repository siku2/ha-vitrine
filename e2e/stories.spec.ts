import { expect, test, undefinedElements } from "./story";

// The list of stories comes from the running Storybook, and each test opens a share of them.
const SHARES = 4;

for (let share = 0; share < SHARES; share++)
  test(`stories show without errors, part ${share + 1} of ${SHARES}`, async ({ page, story }) => {
    const { entries } = (await (await page.request.get("/index.json")).json()) as {
      entries: Record<string, { type: string }>;
    };
    const all = Object.keys(entries).filter((id) => entries[id]!.type === "story");
    const ids = all.filter((_, i) => i % SHARES === share);
    expect(ids).not.toEqual([]);
    test.setTimeout(ids.length * 10_000);
    for (const id of ids)
      await test.step(id, async () => {
        await story(id);
        // Gives the story time to load its data.
        await page.waitForTimeout(500);
        await expect(page.locator("body")).toHaveClass(/sb-show-main/);
        expect(await undefinedElements(page)).toEqual([]);
      });
  });

test("keeps the camera wall when the theme changes", async ({ page, story }) => {
  await story("cards-camera-wall--default");
  const wall = page.locator("vitrine-camera-wall-card");
  for (const theme of ["dark", "light"]) {
    await page.evaluate((value) => {
      const { __STORYBOOK_ADDONS_CHANNEL__: channel } = window as unknown as {
        __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, data: unknown): void };
      };
      channel.emit("updateGlobals", { globals: { theme: value } });
    }, theme);
    await expect(page.locator(`.theme.${theme}`)).toBeAttached();
    await expect(wall.locator(".tile")).toHaveCount(4);
  }
});
