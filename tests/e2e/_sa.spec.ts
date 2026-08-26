import { test } from "@playwright/test";
const KAT = "/private/tmp/claude-501/-Users-szymon-projects-apios/b0bbc726-180d-4129-b510-2b52fecb3dbd/scratchpad";
test("system-app", async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("https://system-app.pl", { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForTimeout(4000);
  for (let i = 0; i < 5; i += 1) {
    await page.evaluate((k) => window.scrollTo(0, k * 800), i);
    await page.waitForTimeout(800);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${KAT}/systemapp.png`, fullPage: true });
});
