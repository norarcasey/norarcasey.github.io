import { test, expect } from "@playwright/test";
import { SITE_ROUTE_PATHS } from "../src/data/siteRoutes";

// No page scrolls sideways on the narrowest phone, 320px, which is also the
// width WCAG 1.4.10 (Reflow) is measured at. axe has no rule for it and jsdom
// has no layout, so only a real browser can settle it (CASEY-22).
const WIDTH = 320;

test.use({ viewport: { width: WIDTH, height: 640 } });

for (const path of SITE_ROUTE_PATHS) {
  test(`${path} does not scroll sideways at ${WIDTH}px`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");

    const { scrollWidth, past } = await page.evaluate((width) => {
      const past = [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > width + 0.5)
        .map(
          (el) =>
            `${el.tagName.toLowerCase()}.${el.getAttribute("class") ?? ""} right ${Math.round(el.getBoundingClientRect().right)}`
        );
      return { scrollWidth: document.documentElement.scrollWidth, past };
    }, WIDTH);

    // The list names the suspects. Some may sit in a scroller of their own,
    // which is allowed, so it is the message and not the assertion.
    expect(
      scrollWidth,
      `Past the right edge of ${path}:\n${past.slice(0, 20).join("\n")}`
    ).toBe(WIDTH);
  });
}
