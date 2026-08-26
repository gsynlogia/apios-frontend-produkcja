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

    expect(styl.rozmiar).toBeLessThan(14);
    expect(styl.grubosc).toBeLessThanOrEqual(400);
    expect(styl.wielkosc).toBe("none");
  });
});

/**
 * Znak na samych zdjęciach.
 *
 * Wymóg z Kodeksu Praktyk Komisji Europejskiej (środek 1.1): oznaczenie ma
 * nieść wielkimi literami skrót „AI" jako główny element — sam symbol nie
 * wystarcza. Poza tym znak musi być widoczny na KAŻDYM kadrze, więc nie może
 * chować się poza obszarem przyciętego zdjęcia ani ginąć pod maską.
 */
test.describe("Znak AI na zdjęciach", () => {
  test("każde zdjęcie w treści ma przy sobie znak", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/oferta");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1500);

    const zdjecia = await page.locator("main picture img").count();
    const znaki = await page.locator("main .apios-znak-ai").count();

    expect(zdjecia).toBeGreaterThan(0);
    expect(znaki).toBe(zdjecia);
  });

  test("znak niesie litery AI, a nie sam symbol", async ({ page }) => {
    await page.goto("/oferta");

    await expect(page.locator(".apios-znak-ai").first()).toContainText("AI");
  });

  test("znak leży w obszarze zdjęcia, nie poza nim", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/oferta");
    await page.waitForTimeout(800);

    const kafel = page.locator("main ul li a").first();
    const zdjecie = await kafel.locator("picture img").boundingBox();
    const znak = await kafel.locator(".apios-znak-ai").boundingBox();

    // Zdjęcia są przycinane do kadru kontenera. Znak wtopiony w plik wypadał
    // wtedy poza widoczny obszar — ten test pilnuje, żeby to nie wróciło.
    expect(znak).not.toBeNull();
    expect(znak!.x).toBeGreaterThanOrEqual(zdjecie!.x - 1);
    expect(znak!.y + znak!.height).toBeLessThanOrEqual(zdjecie!.y + zdjecie!.height + 1);
  });

  test("znak w sekcji otwierającej nie ginie pod maską zdjęcia", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.waitForTimeout(800);

    const fotografia = await page.locator(".apios-hero-photo").boundingBox();
    const znak = await page.locator(".apios-hero-photo .apios-znak-ai").boundingBox();

    // Maska wygasza lewą krawędź fotografii w stronę tekstu — znak musi stać
    // po prawej, w części widocznej w pełni.
    expect(znak).not.toBeNull();
    expect(znak!.x).toBeGreaterThan(fotografia!.x + fotografia!.width / 2);
  });

  test("znak strony stoi po przeciwnej stronie niż znak wtopiony w plik", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/oferta");
    await page.waitForTimeout(800);

    const kafel = page.locator("main ul li a").first();
    const zdjecie = await kafel.locator("picture img").boundingBox();
    const znak = await kafel.locator(".apios-znak-ai").boundingBox();

    // Plik niesie własny znak przy prawej krawędzi kadru. Znak strony musi
    // zostać po lewej — inaczej na zdjęciu pokazanym w całości oba nachodziłyby
    // na siebie i zrobiłaby się nieczytelna plama.
    expect(znak!.x).toBeLessThan(zdjecie!.x + zdjecie!.width / 2);
  });
});
