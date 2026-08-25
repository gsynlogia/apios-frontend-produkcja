import { expect, test } from "@playwright/test";

const SZEROKOSCI = [320, 360, 414, 768, 1024, 1280, 1440];
const ADRESY = ["/", "/oferta", "/oferta/seo", "/kontakt", "/o-nas", "/en"];

/**
 * Serwis ma działać na każdym ekranie — od najwęższych telefonów po monitor.
 *
 * Test pilnuje najczęstszego błędu układu: strony, która przewija się w bok.
 * Na telefonie objawia się to tym, że treść „ucieka" przy przesuwaniu palcem
 * i część tekstu zostaje poza ekranem.
 */
test("żadna podstrona nie przewija się w bok", async ({ page }) => {
  test.setTimeout(180_000);
  const problemy: string[] = [];
  for (const szerokosc of SZEROKOSCI) {
    await page.setViewportSize({ width: szerokosc, height: 900 });
    for (const adres of ADRESY) {
      await page.goto(adres);
      await page.waitForTimeout(300);
      const nadmiar = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (nadmiar > 1) {problemy.push(`${szerokosc}px ${adres}: +${nadmiar}px`);}
    }
  }
  expect(problemy).toEqual([]);
});
