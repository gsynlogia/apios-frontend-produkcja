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

/**
 * Dwujęzyczność zgody na ciasteczka — do 2026-07-31 baner mówił po polsku
 * także na `/en`. Był jedynym miejscem w serwisie bez tłumaczenia.
 */
test.describe("Zgoda na ciasteczka", () => {
  test("baner mówi w języku strony", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Akceptuj wszystkie" })).toBeVisible();

    await page.context().clearCookies();
    await page.goto("/en");
    await expect(page.getByRole("button", { name: "Accept all" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Necessary only" })).toBeVisible();
  });

  test("okno ustawień otwiera się i pokazuje cztery kategorie", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Dostosuj" }).click();

    await expect(page.getByRole("heading", { name: "Ustawienia prywatności" })).toBeVisible();
    await expect(page.getByRole("switch")).toHaveCount(3);
  });
});

/**
 * Dane kontaktowe firmy. Do 2026-08-25 na stronie stały wartości zastępcze
 * (Warszawa, ul. Przykładowa, numer 600 000 000, NIP 000-000-00-00) — czyli
 * nieprawdziwe dane rejestrowe w regulaminie i polityce prywatności.
 */
test.describe("Dane kontaktowe", () => {
  test("strona kontaktu pokazuje prawdziwy adres i skrzynkę", async ({ page }) => {
    await page.goto("/kontakt");

    await expect(page.getByRole("link", { name: "bok@apios.pl" }).first()).toBeVisible();
    await expect(page.getByText(/ul\. Kartuska 422A, 80-125 Gdańsk/).first()).toBeVisible();
  });

  test("numer telefonu nie pojawia się nigdzie na stronie", async ({ page }) => {
    // Numeru jeszcze nie znamy. Dopóki `SITE.phone` jest puste, żaden odnośnik
    // `tel:` nie ma prawa się pokazać — lepiej brak numeru niż zmyślony.
    for (const adres of ["/", "/kontakt", "/o-nas"]) {
      await page.goto(adres);
      await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
    }
  });

  test("dokumenty prawne podają pełną nazwę firmy bez pustego numeru NIP", async ({ page }) => {
    await page.goto("/polityka-prywatnosci");
    await expect(page.getByText(/APIOS sp\. z o\.o\./).first()).toBeVisible();
    // Pusty nawias albo zastępczy numer oznaczałby, że dane rejestrowe wyciekły
    // do dokumentu w niepełnej postaci.
    await expect(page.getByText(/\(\s*\)|000-000-00-00/)).toHaveCount(0);
  });
});
