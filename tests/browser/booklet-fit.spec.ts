import { expect, test, type Page } from "@playwright/test";

async function expectChapterToFit(page: Page) {
  await expect.poll(() => page.evaluate(() => {
    const viewport = document.documentElement;
    const stage = document.querySelector("#sales-booklet main")!.getBoundingClientRect();
    const content = document.querySelector(".chapter:not([hidden]) .chapter-body")!.getBoundingClientRect();
    const footer = document.querySelector(".booklet-footer")!.getBoundingClientRect();
    return viewport.scrollWidth <= viewport.clientWidth &&
      viewport.scrollHeight <= window.innerHeight + 1 &&
      content.left >= -1 && content.right <= viewport.clientWidth + 1 &&
      content.top >= stage.top - 1 && content.bottom <= footer.top + 1 &&
      footer.bottom <= window.innerHeight + 1;
  })).toBe(true);
}

for (const path of ["/booklet", "/es/booklet"]) {
  test(`all chapters and interactive states fit on desktop at ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop");
    test.setTimeout(120_000);
    await page.goto(path);
    await page.locator("main[data-fit]").waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width, height });
      const chapters = page.locator(".chapter-nav a");
      for (let i = 0; i < await chapters.count(); i++) {
        const link = chapters.nth(i);
        await link.click();
        await expect(link).toHaveAttribute("aria-current", "page");
        await expectChapterToFit(page);
        const chapter = page.locator(".chapter:not([hidden])");
        for (const button of await chapter.locator('button[role="tab"], button[aria-pressed]').all()) {
          await button.click();
          await expectChapterToFit(page);
        }
        const slider = chapter.getByRole("slider");
        if (await slider.count()) {
          await slider.press("End");
          await expectChapterToFit(page);
        }
      }
    }
  });
}
