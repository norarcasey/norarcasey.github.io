import { test, expect, type Page } from "@playwright/test";

// Where a navigation leaves the reader. jsdom has no layout and no scroll
// position, so only a real browser can settle it (CASEY-35).

const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

/** Scrolls the project link into view and returns how far down that was. */
async function scrollToArkanoraLink(page: Page) {
  const link = page.locator('main a[href="/arkanora"]').first();
  await link.scrollIntoViewIfNeeded();
  const y = await scrollY(page);
  expect(y).toBeGreaterThan(200);
  return { link, y };
}

test.describe("scroll position across navigations", () => {
  test("a link to another page opens it at the top", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const { link } = await scrollToArkanoraLink(page);

    await link.click();
    await expect(page.locator(".showcase-header h1")).toBeVisible();
    await expect.poll(() => scrollY(page)).toBe(0);
  });

  test("Back returns to where the reader was", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const { link, y } = await scrollToArkanoraLink(page);

    await link.click();
    await expect(page.locator(".showcase-header h1")).toBeVisible();
    await expect.poll(() => scrollY(page)).toBe(0);

    await page.goBack();
    await expect(link).toBeVisible();
    await expect
      .poll(async () => Math.abs((await scrollY(page)) - y))
      .toBeLessThanOrEqual(2);
  });

  test("a link with an anchor lands on its section", async ({ page }) => {
    await page.goto("/resume");
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Work" })
      .click();
    await expect(page.locator("#work")).toBeFocused();
    await expect(page.locator("#work")).toBeInViewport();
    expect(await scrollY(page)).toBeGreaterThan(0);
  });
});
