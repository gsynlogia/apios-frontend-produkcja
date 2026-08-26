import { expect, test } from "@playwright/test";

/**
 * Ścieżki użytkownika na stronie głównej — układ „v2 agencyjna".
 *
 * Testy celują w role i widoczny tekst, nie w klasy CSS. Dzięki temu przetrwają
 * zmianę wyglądu, a wywalą się dopiero wtedy, gdy zepsuje się zachowanie.
 */

test.describe("Strona główna", () => {
  test("otwiera się na obszarze wskazanym przez HERO_START", async ({ page }) => {
    await page.goto("/");

    // Decyzja marketingowa: strona zaczyna od cyberbezpieczeństwa, choć
    // kolejność zakładek zostaje bez zmian.
    const aktywna = page.getByRole("tab", { selected: true });
    await expect(aktywna).toHaveText(/cyberbezpieczeństwo/i);
    await expect(
      page.getByRole("tabpanel").filter({ visible: true }).getByRole("heading", { level: 1 }),
    ).toBeVisible();
  });

  test("pokazuje sekcję otwierającą z nagłówkiem i wezwaniem do działania", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/APIOS/);

    const widoczny = page.getByRole("tabpanel").filter({ visible: true });
    await expect(widoczny.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(widoczny.getByRole("link", { name: /darmowa wycena/i })).toBeVisible();
  });

  test("nawigator obszarów przełącza treść sekcji otwierającej", async ({ page }) => {
    await page.goto("/");

    const zakladki = page.getByRole("tab");
    await expect(zakladki).toHaveCount(7);

    const pierwszy = await page
      .getByRole("tabpanel")
      .filter({ visible: true })
      .getByRole("heading", { level: 1 })
      .textContent();

    await zakladki.nth(2).click();

    const drugi = await page
      .getByRole("tabpanel")
      .filter({ visible: true })
      .getByRole("heading", { level: 1 })
      .textContent();

    expect(drugi).not.toBe(pierwszy);
    await expect(zakladki.nth(2)).toHaveAttribute("aria-selected", "true");
  });

  test("nawigatorem da się sterować strzałkami", async ({ page }) => {
    await page.goto("/");

    const zakladki = page.getByRole("tab");
    await zakladki.first().focus();
    await page.keyboard.press("ArrowRight");

    await expect(zakladki.nth(1)).toBeFocused();
    await expect(zakladki.nth(1)).toHaveAttribute("aria-selected", "true");
  });

  test("treść ukrytych slajdów jest wyłączona z obsługi klawiaturą", async ({ page }) => {
    await page.goto("/");

    const ukryte = page.locator('[role="tabpanel"][aria-hidden="true"]');
    await expect(ukryte).toHaveCount(6);
    await expect(ukryte.first()).toHaveAttribute("inert", "");
  });

  test("sekcja otwierająca nie zmienia się sama", async ({ page }) => {
    await page.goto("/");

    const przed = await page
      .getByRole("tabpanel")
      .filter({ visible: true })
      .getByRole("heading", { level: 1 })
      .textContent();

    // Automatyczna rotacja została usunięta świadomie (psuła wskaźnik LCP).
    // Ten test pilnuje, żeby nie wróciła niepostrzeżenie.
    await page.waitForTimeout(9000);

    const po = await page
      .getByRole("tabpanel")
      .filter({ visible: true })
      .getByRole("heading", { level: 1 })
      .textContent();

    expect(po).toBe(przed);
  });

  test("pokazuje odnośniki do wszystkich obszarów oferty", async ({ page }) => {
    await page.goto("/");

    const odnosniki = page.locator('a[href*="/oferta/"]');
    const adresy = await odnosniki.evaluateAll((elementy) =>
      [...new Set(elementy.map((element) => (element as HTMLAnchorElement).pathname))],
    );

    expect(adresy.filter((adres) => adres.startsWith("/oferta/"))).toHaveLength(8);
  });

  test("menu prowadzi wprost do obszaru oferty", async ({ page }) => {
    await page.goto("/");

    // Na wąskim ekranie nawigacja siedzi pod przyciskiem menu — test ma
    // sprawdzać drogę użytkownika, więc musi przejść tą samą trasą co on.
    const przyciskMenu = page.getByRole("button", { name: /menu/i });
    if (await przyciskMenu.isVisible()) {
      await przyciskMenu.click();
    }

    await page.getByRole("link", { name: "Cyberochrona", exact: true }).first().click();

    await expect(page).toHaveURL(/\/oferta\/cyberbezpieczenstwo$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("przełącznik języka prowadzi do wersji angielskiej", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: /switch to english/i }).click();

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test.describe("Nawigacja na wąskim ekranie", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("menu otwiera się przyciskiem i zamyka klawiszem Escape", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /menu/i }).click();
    const menu = page.getByRole("navigation", { name: /menu/i });
    await expect(menu).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
  });
});

/**
 * Fotografie wprowadzone 2026-07-31 — serwis bez nich czytał się jak
 * dokumentacja techniczna. Testy pilnują dwóch rzeczy naraz: że zdjęcia
 * faktycznie są tam, gdzie mają być, i że nie kosztują wydajności
 * w miejscach, w których nic nie wnoszą.
 */
test.describe("Fotografie serwisu", () => {
  test("plakietka na zdjęciu jest w całości widoczna", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const plakietka = page.getByText(/pozycje w górę/i);
    await plakietka.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    // Kadr zdjęcia jest przycinany do kształtu łuku. Plakietka MUSI leżeć poza
    // tym przycinaniem — inaczej łuk ucina jej brzeg razem z połową napisu.
    const napis = await plakietka.boundingBox();
    const przyciete = await plakietka.evaluate((element) => {
      const wlasny = element.getBoundingClientRect();
      let rodzic = element.parentElement;
      while (rodzic !== null) {
        const styl = getComputedStyle(rodzic);
        if (styl.overflow !== "visible") {
          const rama = rodzic.getBoundingClientRect();
          return wlasny.left < rama.left - 1 || wlasny.right > rama.right + 1;
        }
        rodzic = rodzic.parentElement;
      }
      return false;
    });

    expect(przyciete).toBe(false);
    // Pełny napis, nie jego kikut.
    expect(napis?.width ?? 0).toBeGreaterThan(200);
  });

  test("blok z treścią obok zdjęcia pokazuje nagłówek, punkty i fotografię", async ({ page }) => {
    await page.goto("/");

    const blok = page.getByRole("heading", { name: /widoczność, którą widać w liczbach/i });
    await expect(blok).toBeVisible();

    const sekcja = page.locator("section").filter({ has: blok });
    await expect(sekcja.getByRole("img")).toBeVisible();
    await expect(sekcja.getByRole("listitem")).toHaveCount(3);
  });

  test("każdy kafel oferty ma własną fotografię", async ({ page }) => {
    await page.goto("/oferta");

    // Osiem obszarów oferty, każdy z jednym zdjęciem w wierszu. Liczymy
    // wewnątrz listy, bo poza nią stoi jeszcze fotografia w pasie zamykającym.
    const zdjecia = page.locator("main ul li a img");
    await expect(zdjecia).toHaveCount(8);
  });

  test("fotografia sekcji otwierającej nie ładuje się na wąskim ekranie", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    // Na telefonie tekst zajmuje całą szerokość, więc zdjęcie i tak byłoby
    // niewidoczne — a pobrane kosztowałoby transfer i czas dekodowania.
    const fotografia = page.locator(".apios-hero-photo");
    await expect(fotografia).toHaveCount(1);
    await expect(fotografia).toBeHidden();
  });

  test("karty reagują na wskazanie, ale nie przesuwają układu", async ({ page }) => {
    await page.goto("/");

    const karta = page.locator("main a").filter({ hasText: /katalogi firm/i }).first();
    const przed = await karta.boundingBox();
    await karta.hover();
    const po = await karta.boundingBox();

    // Uniesienie to sama transformacja — pudełko w układzie musi zostać w miejscu.
    expect(przed?.width).toBe(po?.width);
    expect(przed?.height).toBe(po?.height);
  });
});

/**
 * Kształt sekcji otwierającej ustalony 2026-07-31: slajd to zdjęcie obszaru
 * plus hasło. Panel z paskami procentowymi został z niego usunięty na wyraźne
 * polecenie Szymona — te testy pilnują, żeby nie wrócił.
 */
test.describe("Sekcja otwierająca", () => {
  test("slajd nie pokazuje pasków z procentami", async ({ page }) => {
    await page.goto("/");

    const widoczny = page.getByRole("tabpanel").filter({ visible: true });
    await expect(widoczny).not.toContainText("%");
    await expect(widoczny.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("przełączenie obszaru zmienia zdjęcie w tle", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const fotografia = page.locator(".apios-hero-photo img");
    const pierwsze = await fotografia.getAttribute("src");

    await page.getByRole("tab").nth(3).click();
    await expect(fotografia).not.toHaveAttribute("src", pierwsze ?? "");
  });

  test("na starcie ładuje się dokładnie jedno zdjęcie sekcji otwierającej", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Siedem obrazów naraz dławiłoby pierwsze wyświetlenie strony.
    await expect(page.locator(".apios-hero-photo img")).toHaveCount(1);
  });
});
