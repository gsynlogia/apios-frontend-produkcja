import { expect, test } from "@playwright/test";

/**
 * Ułatwienia dostępu — panel z wielkością tekstu, kontrastem i podkreśleniami.
 *
 * Testy sprawdzają to, co robi człowiek, który nie widzi drobnego druku:
 * otwiera panel, powiększa tekst, włącza kontrast i oczekuje, że po powrocie
 * na stronę ustawienie nadal działa.
 */

test.describe("Ułatwienia dostępu", () => {
  test("przycisk panelu jest na każdej podstronie", async ({ page }) => {
    for (const adres of ["/", "/oferta", "/kontakt", "/en"]) {
      await page.goto(adres);
      await expect(page.getByRole("button", { name: /ustawienia dostępności|accessibility/i })).toBeVisible();
    }
  });

  test("panel otwiera się i zamyka klawiszem Escape", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /ustawienia dostępności/i }).click();
    const panel = page.getByRole("dialog", { name: /ułatwienia dostępu/i });
    await expect(panel).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
  });

  test("powiększenie tekstu naprawdę powiększa treść", async ({ page }) => {
    await page.goto("/");
    const naglowek = page.getByRole("heading", { level: 1 }).first();
    const przed = (await naglowek.boundingBox())?.height ?? 0;

    await page.getByRole("button", { name: /ustawienia dostępności/i }).click();
    await page.getByRole("button", { name: "Największa", exact: true }).click();
    await page.waitForTimeout(300);

    const po = (await naglowek.boundingBox())?.height ?? 0;
    expect(po).toBeGreaterThan(przed);
  });

  test("wysoki kontrast realnie podnosi czytelność tekstu", async ({ page }) => {
    await page.goto("/");

    /** Kontrast dwóch kolorów wg WCAG — liczony na tym, co naprawdę widać. */
    const zmierz = () =>
      page.evaluate(() => {
        const naLiczby = (kolor: string) =>
          (kolor.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number);
        const jasnosc = (kolor: string) => {
          const [r = 0, g = 0, b = 0] = naLiczby(kolor).map((k) => k / 255);
          const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
          return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
        };
        const tresc = document.querySelector("main p") ?? document.body;
        const a = jasnosc(getComputedStyle(tresc).color);
        const b = jasnosc(getComputedStyle(document.body).backgroundColor);
        const [wyzej, nizej] = a > b ? [a, b] : [b, a];
        return (wyzej + 0.05) / (nizej + 0.05);
      });

    const przed = await zmierz();

    await page.getByRole("button", { name: /ustawienia dostępności/i }).click();
    await page.getByRole("switch", { name: /wysoki kontrast/i }).click();
    await page.waitForTimeout(200);

    const po = await zmierz();

    expect(po).toBeGreaterThan(przed);
    // Poziom AAA według WCAG dla tekstu czytanego.
    expect(po).toBeGreaterThan(7);

    // Strona ma zostać JASNA — wysoki kontrast to ciemny tekst na bieli,
    // a nie odwrócenie barw na ciemny motyw.
    const tlo = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(tlo).toBe("rgb(255, 255, 255)");
  });

  test("ustawienie przeżywa przejście na inną podstronę", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /ustawienia dostępności/i }).click();
    await page.getByRole("button", { name: "Większa", exact: true }).click();

    await page.goto("/oferta");
    await expect(page.locator("html")).toHaveAttribute("data-tekst", "duzy");
  });

  test("przywrócenie domyślnych cofa wszystkie zmiany", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /ustawienia dostępności/i }).click();
    await page.getByRole("button", { name: "Największa", exact: true }).click();
    await page.getByRole("switch", { name: /wysoki kontrast/i }).click();
    await page.getByRole("button", { name: /przywróć ustawienia domyślne/i }).click();

    await expect(page.locator("html")).toHaveAttribute("data-tekst", "zwykly");
    await expect(page.locator("html")).toHaveAttribute("data-kontrast", "zwykly");
  });

  test("panel działa po angielsku", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: /accessibility settings/i }).click();

    await expect(page.getByRole("dialog", { name: /accessibility/i })).toBeVisible();
    await expect(page.getByRole("switch", { name: /high contrast/i })).toBeVisible();
  });
});
