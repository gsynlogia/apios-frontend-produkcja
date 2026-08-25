/**
 * Zgłoszenie z formularza kontaktowego — model i walidacja.
 *
 * Powód obecności: dane z formularza przychodzą z przeglądarki, więc nie wolno
 * im ufać. Sprawdzenie po stronie przeglądarki jest wygodą dla człowieka;
 * prawdziwą bramą jest ta klasa, przez którą przechodzi każde zgłoszenie zanim
 * powstanie z niego list.
 *
 * Wzorzec: Fabryka statyczna (`utworz`).
 * Powód: obiekt ma istnieć wyłącznie w stanie poprawnym. Konstruktor jest
 * prywatny, więc nie da się ominąć walidacji ani zbudować zgłoszenia
 * „półgotowego”, które gdzieś dalej okaże się puste.
 */

/** Zgłoszenie nie przeszło walidacji. `pola` mówi, które dokładnie zawiodły. */
export class ValidationError extends Error {
  readonly pola: readonly string[];

  constructor(pola: readonly string[]) {
    super(`Niepoprawne pola zgłoszenia: ${pola.join(", ")}`);
    this.name = "ValidationError";
    this.pola = pola;
  }
}

const LIMITY = {
  imie: { min: 2, max: 80 },
  email: { min: 6, max: 254 },
  temat: { min: 3, max: 140 },
  wiadomosc: { min: 20, max: 3000 },
  telefon: { min: 6, max: 30 },
} as const;

// Adres sprawdzamy wzorcem świadomie prostym: część lokalna, małpa, domena
// z kropką i końcówką. Pełna zgodność z RFC 5322 odrzuca adresy, które
// realnie działają, i przepuszcza takie, których i tak nikt nie obsłuży.
const WZORZEC_EMAIL = /^[^\s@,;:<>"]+@[^\s@.,;:<>"]+(\.[^\s@.,;:<>"]+)+$/;
const WZORZEC_TELEFONU = /^[+\d][\d\s()-]{5,29}$/;
// Znak nowej linii w temacie pozwoliłby dopisać własne nagłówki listu.
const ZNAKI_STERUJACE = /[\r\n\t\0]/;

/** Zdejmuje białe znaki i sprowadza wartość do napisu; wszystko inne → pusty napis. */
function napis(wartosc: unknown): string {
  return typeof wartosc === "string" ? wartosc.trim() : "";
}

function dlugoscPoza(wartosc: string, { min, max }: { min: number; max: number }): boolean {
  return wartosc.length < min || wartosc.length > max;
}

export interface ContactData {
  imie: string;
  email: string;
  telefon: string | null;
  temat: string;
  wiadomosc: string;
}

export class ContactMessage {
  readonly imie: string;
  readonly email: string;
  readonly telefon: string | null;
  readonly temat: string;
  readonly wiadomosc: string;

  private constructor(dane: ContactData) {
    this.imie = dane.imie;
    this.email = dane.email;
    this.telefon = dane.telefon;
    this.temat = dane.temat;
    this.wiadomosc = dane.wiadomosc;
  }

  /**
   * Buduje zgłoszenie z surowych danych żądania.
   *
   * @throws {ValidationError} gdy którekolwiek pole nie spełnia reguł
   */
  static utworz(surowe: Record<string, unknown>): ContactMessage {
    const dane = surowe ?? {};
    const imie = napis(dane.imie);
    const email = napis(dane.email).toLowerCase();
    const telefon = napis(dane.telefon);
    const temat = napis(dane.temat);
    const wiadomosc = napis(dane.wiadomosc);

    const bledy: string[] = [];
    if (dlugoscPoza(imie, LIMITY.imie)) {bledy.push("imie");}
    if (dlugoscPoza(email, LIMITY.email) || !WZORZEC_EMAIL.test(email)) {bledy.push("email");}
    if (telefon !== "" && !WZORZEC_TELEFONU.test(telefon)) {bledy.push("telefon");}
    if (dlugoscPoza(temat, LIMITY.temat) || ZNAKI_STERUJACE.test(temat)) {bledy.push("temat");}
    if (dlugoscPoza(wiadomosc, LIMITY.wiadomosc)) {bledy.push("wiadomosc");}
    if (dane.zgoda !== true) {bledy.push("zgoda");}
    // Pułapka: pole ukryte przed człowiekiem, wypełniane tylko przez automat.
    if (napis(dane.pulapka) !== "") {bledy.push("pulapka");}

    if (bledy.length > 0) {
      throw new ValidationError(bledy);
    }

    return new ContactMessage({
      imie,
      email,
      telefon: telefon === "" ? null : telefon,
      temat,
      wiadomosc,
    });
  }

  /** Treść listu, który trafia do skrzynki — czytelna bez otwierania serwisu. */
  tresc(): string {
    const wiersze = [
      `Nadawca: ${this.imie}`,
      `E-mail: ${this.email}`,
      ...(this.telefon === null ? [] : [`Telefon: ${this.telefon}`]),
      `Temat: ${this.temat}`,
      "",
      this.wiadomosc,
      "",
      "—",
      "Wiadomość wysłana z formularza na stronie apios.pl.",
    ];
    return wiersze.join("\n");
  }
}
