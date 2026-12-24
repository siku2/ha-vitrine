import { type Page, test as base, expect } from "@playwright/test";

interface Fixtures {
  // Opens a story by its ID.
  story: (id: string) => Promise<void>;
}

// Fails the test when the page throws an error.
export const test = base.extend<Fixtures>({
  story: async ({ page }, use) => {
    const errors: Error[] = [];
    page.on("pageerror", (e) => errors.push(e));
    await use(async (id) => {
      await page.goto(`/iframe.html?viewMode=story&id=${id}`);
      await expect(page.locator("#storybook-root > *").first()).toBeAttached();
    });
    expect(errors).toEqual([]);
  },
});

// Custom elements on the page that nothing defines. Home Assistant shows nothing for them.
export const undefinedElements = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const names = new Set<string>();
    const visit = (root: ParentNode): void => {
      for (const e of root.querySelectorAll("*")) {
        if (e.localName.includes("-") && !customElements.get(e.localName)) names.add(e.localName);
        if (e.shadowRoot) visit(e.shadowRoot);
      }
    };
    visit(document.querySelector("#storybook-root")!);
    return [...names];
  });

export { expect };
