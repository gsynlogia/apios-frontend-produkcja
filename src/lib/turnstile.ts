/**
 * Weryfikacja odpowiedzi Cloudflare Turnstile.
 *
 * Powód obecności: formularz bez zabezpieczenia zbiera spam automatów w ciągu
 * kilku dni. Turnstile jest odpowiednikiem reCAPTCHA, ale bez śledzenia
 * użytkownika — w większości przypadków nie wymaga od człowieka żadnego
 * kliknięcia. Sam znacznik z przeglądarki niczego nie dowodzi; dowodem jest
 * dopiero potwierdzenie u Cloudflare, i to robi ta klasa.
 *
 * Wzorzec: Adapter. Zamyka obcy interfejs HTTP w jedną metodę zrozumiałą
 * dla reszty aplikacji i pozwala podmienić go w testach.
 */

const ADRES_WERYFIKACJI = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const LIMIT_CZASU_MS = 8000;

/** Wywołanie sieciowe wstrzykiwane przez konstruktor — w testach podstawiane. */
export type Wywolanie = typeof fetch;

export class TurnstileVerifier {
  readonly #sekret: string;
  readonly #wywolaj: Wywolanie;

  constructor(sekret: string, wywolaj?: Wywolanie) {
    if (sekret === "") {
      throw new Error("Brak sekretu Turnstile — ustaw TURNSTILE_SECRET_KEY.");
    }
    this.#sekret = sekret;
    // Odwołanie do globalnego `fetch` odroczone do wywołania — w konstruktorze
    // wymuszałoby jego obecność nawet tam, gdzie klasa tylko sprawdza dane.
    this.#wywolaj = wywolaj ?? ((zasob, opcje) => fetch(zasob, opcje));
  }

  /**
   * Sprawdza znacznik otrzymany z formularza.
   *
   * @param znacznik - wartość pola `cf-turnstile-response`
   * @param adresIp - adres nadawcy, jeśli znany (Cloudflare bierze go pod uwagę)
   * @returns czy Cloudflare potwierdził, że po drugiej stronie jest człowiek
   */
  async sprawdz(znacznik: string, adresIp?: string): Promise<boolean> {
    if (znacznik === "") {
      return false;
    }

    const dane = new FormData();
    dane.append("secret", this.#sekret);
    dane.append("response", znacznik);
    if (adresIp !== undefined && adresIp !== "") {
      dane.append("remoteip", adresIp);
    }

    // Bez limitu czasu wiszące połączenie zatrzymałoby całe żądanie formularza.
    const odpowiedz = await this.#wywolaj(ADRES_WERYFIKACJI, {
      method: "POST",
      body: dane,
      signal: AbortSignal.timeout(LIMIT_CZASU_MS),
    });

    if (!odpowiedz.ok) {
      return false;
    }

    const wynik = (await odpowiedz.json()) as { success?: boolean };
    return wynik.success === true;
  }
}
