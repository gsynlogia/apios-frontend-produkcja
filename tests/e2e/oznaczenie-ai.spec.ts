import { expect, test } from "@playwright/test";

/**
 * Ujawnienie udziału sztucznej inteligencji — art. 50 rozporządzenia UE 2024/1689
 * (akt o sztucznej inteligencji), obowiązujący od 2 sierpnia 2026.
 *
 * Testy pilnują trzech rzeczy: że nota jest na każdej podstronie, że stoi tam,
 * gdzie ustalono (na samym dole, po lewej), i że mówi w języku strony. Znika
 * którakolwiek z nich — serwis publikuje materiały AI bez ujawnienia.
 */

const PODSTRONY = ["/", "/oferta", "/oferta/seo", "/kontakt", "/o-nas"];

test.describe("Oznaczenie AI", () => {
  for (const adres of PODSTRONY) {
    test(`nota o AI jest widoczna na ${adres}`, async ({ page }) => {
      await page.goto(adres);

      const nota = page.getByRole("complementary", { name: /sztucznej inteligencji/i });
      await expect(nota).toBeVisible();
      await expect(nota).toContainText(/przy wsparciu sztucznej inteligencji/i);
    });
  }

  test("nota stoi pod treścią i nad stopką", async ({ page }) => {
    await page.goto("/oferta/seo");

    const nota = page.getByRole("complementary", { name: /sztucznej inteligencji/i });
    const gornaKrawedz = (await nota.boundingBox())?.y ?? 0;
    const trescDol = await page.locator("main").evaluate((element) => {
      const pudelko = element.getBoundingClientRect();
      return pudelko.top + window.scrollY + pudelko.height;
    });
    const stopkaGora = await page.locator("footer").evaluate((element) => {
      return element.getBoundingClientRect().top + window.scrollY;
    });

    expect(gornaKrawedz).toBeGreaterThanOrEqual(trescDol - 1);
    expect(gornaKrawedz).toBeLessThan(stopkaGora);
  });

  test("nota trzyma się lewej krawędzi treści", async ({ page }) => {
    await page.goto("/");

    const napis = page.getByText(/przy wsparciu sztucznej inteligencji/i);
    const lewaNoty = (await napis.boundingBox())?.x ?? 0;
    const szerokoscOkna = page.viewportSize()?.width ?? 1280;

    // Lewa połowa ekranu — po prawej stronie znakuje Google, my stoimy naprzeciw.
    expect(lewaNoty).toBeLessThan(szerokoscOkna / 2);
  });

  test("nota mówi po angielsku w wersji angielskiej", async ({ page }) => {
    await page.goto("/en/oferta");

    const nota = page.getByRole("complementary", { name: /artificial intelligence/i });
    await expect(nota).toContainText(/with the support of artificial intelligence/i);
  });

  test("nota nie krzyczy — drobny druk, bez pogrubienia i bez wielkich liter", async ({ page }) => {
    await page.goto("/o-nas");

    const styl = await page
      .getByText(/przy wsparciu sztucznej inteligencji/i)
      .evaluate((element) => {
        const obliczony = getComputedStyle(element);
        return {
          rozmiar: Number.parseFloat(obliczony.fontSize),
          grubosc: Number.parseInt(obliczony.fontWeight, 10),
          wielkosc: obliczony.textTransform,
        };
      });

    // Drobny druk stopki: mniejszy niż tekst czytany (14 px), zwykłej grubości.
    expect(styl.rozmiar).toBeLessThan(14);
    expect(styl.grubosc).toBeLessThanOrEqual(400);
    expect(styl.wielkosc).toBe("none");
  });
});
