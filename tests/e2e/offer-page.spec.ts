import { expect, test } from "@playwright/test";

/** Slugi wszystkich obszarów oferty — kolejność jak w serwisie. */
const SLUGI = [
  "seo",
  "strony-internetowe",
  "katalogi-firm",
  "automatyzacje-ai",
  "agenci-ai-n8n",
  "cyberbezpieczenstwo",
  "narzedzia-marketingowe",
] as const;

test.describe("Oferta", () => {
  test("przegląd oferty wymienia wszystkie obszary", async ({ page }) => {
    await page.goto("/oferta");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    for (const slug of SLUGI) {
      await expect(page.locator(`a[href$="/oferta/${slug}"]`).first()).toBeVisible();
    }
  });

  for (const slug of SLUGI) {
    test(`podstrona /oferta/${slug} ma komplet sekcji`, async ({ page }) => {
      await page.goto(`/oferta/${slug}`);

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      // Każda oferta opisuje: co dostajesz, jak to działa, pakiety i pytania.
      await expect(page.getByRole("heading", { level: 2 })).not.toHaveCount(0);
      await expect(page.getByRole("link", { name: /darmowa wycena/i }).first()).toBeVisible();
    });
  }

  test("nagłówek oferty jest czytelny na ciemnym tle", async ({ page }) => {
    await page.goto("/oferta/seo");

    // Regresja z 2026-07-30: nagłówki miały kolor wpisany w warstwie bazowej,
    // przez co h1 na ciemnym zdjęciu robił się ciemny i znikał.
    const kolor = await page
      .getByRole("heading", { level: 1 })
      .evaluate((element) => getComputedStyle(element).color);

    expect(kolor).toBe("rgb(255, 255, 255)");
  });

  test("nieistniejąca oferta zwraca kod 404", async ({ page }) => {
    const odpowiedz = await page.goto("/oferta/nie-ma-takiej-oferty");
    expect(odpowiedz?.status()).toBe(404);
  });
});

test.describe("Formularz kontaktu", () => {
  test("odmawia wysłania pustego formularza i mówi dlaczego", async ({ page }) => {
    await page.goto("/kontakt");

    await page.getByRole("button", { name: /wyślij zapytanie/i }).click();

    await expect(page.getByText(/uzupełnij wymagane pola/i)).toBeVisible();
  });

  test("odrzuca niepoprawny adres e-mail", async ({ page }) => {
    await page.goto("/kontakt");

    await page.getByLabel(/imię i nazwisko/i).fill("Jan Kowalski");
    await page.getByLabel(/e-mail/i).fill("to-nie-jest-adres");
    await page.getByLabel(/wiadomość/i).fill("Proszę o wycenę pozycjonowania.");
    await page.getByRole("button", { name: /wyślij zapytanie/i }).click();

    await expect(page.getByText(/poprawny adres e-mail/i)).toBeVisible();
  });
});
