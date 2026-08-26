import { expect, test } from "@playwright/test";

/**
 * Postacie wkomponowane w treść.
 *
 * Testy pilnują trzech rzeczy, na które Szymon zwracał uwagę: postać ma być
 * DUŻA, ma stać BLISKO tekstu, który pokazuje, i ma znikać na wąskim ekranie
 * zamiast spychać treść w dół.
 */

test.describe("Postacie", () => {
  test("postać w pasie jest duża, nie dodatkiem z boku", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");

    const postac = page.locator('main img[src*="/images/postacie/"]').first();
    await postac.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    const pudelko = await postac.boundingBox();
    // Skala wzorca (system-app.pl): postać zajmuje istotną część wysokości pasa,
    // a nie sto pikseli w rogu.
    expect(pudelko?.height ?? 0).toBeGreaterThan(320);
  });

  test("między tekstem a postacią nie ma dziury", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/");

    const postac = page.locator('main img[src*="/images/postacie/"]').first();
    await postac.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    const pudelkoPostaci = await postac.boundingBox();
    const naglowek = await page
      .getByRole("heading", { name: /pomagamy, bo lubimy/i })
      .boundingBox();

    // Przerwa liczona od prawej krawędzi kolumny z treścią do postaci.
    // Przy dwóch kolumnach bez wypełnienia potrafiła sięgać pół ekranu.
    const przerwa = (pudelkoPostaci?.x ?? 0) - (naglowek?.x ?? 0) - (naglowek?.width ?? 0);
    expect(przerwa).toBeLessThan(560);
  });

  test("postacie znikają na telefonie i nie spychają treści", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    // Na wąskim ekranie liczy się treść, nie gest — postać zajęłaby pół ekranu.
    const widoczne = page.locator('main img[src*="/images/postacie/"]').filter({ visible: true });
    await expect(widoczne).toHaveCount(0);
  });

  test("każda postać niesie znak AI", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("/kontakt");
    await page.waitForTimeout(800);

    const postacie = await page.locator('main img[src*="/images/postacie/"]').count();
    const znaki = await page.locator("main .apios-znak-ai").count();

    expect(postacie).toBeGreaterThan(0);
    expect(znaki).toBeGreaterThanOrEqual(postacie);
  });
});
