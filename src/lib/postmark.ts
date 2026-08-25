/**
 * Wysyłka listu przez Postmark.
 *
 * Powód obecności: zgłoszenie z formularza musi trafić do skrzynki, a serwis
 * nie ma własnego serwera poczty. Postmark podpisuje wiadomość kluczem DKIM
 * domeny apios.pl, więc list nie ląduje w spamie.
 *
 * Wzorzec: Adapter za interfejsem `Mailer`.
 * Powód: reszta aplikacji ma wiedzieć „wyślij list”, a nie znać cudze API.
 * Zmiana dostawcy poczty to wtedy jedna nowa klasa, a nie przeróbka trasy.
 */

const ADRES_API = "https://api.postmarkapp.com/email";
const LIMIT_CZASU_MS = 10000;

export interface List {
  od: string;
  do: string;
  kopiaUkryta?: string;
  odpowiedzDo?: string;
  temat: string;
  tresc: string;
}

export interface Mailer {
  wyslij(list: List): Promise<void>;
}

/** Poczta nie przyjęła listu — trasa zamienia to na komunikat dla człowieka. */
export class MailerError extends Error {
  constructor(powod: string) {
    super(`Wysyłka nie powiodła się: ${powod}`);
    this.name = "MailerError";
  }
}

export type Wywolanie = typeof fetch;

export class PostmarkMailer implements Mailer {
  readonly #token: string;
  readonly #wywolaj: Wywolanie;

  constructor(token: string, wywolaj?: Wywolanie) {
    if (token === "") {
      throw new Error("Brak tokenu Postmark — ustaw POSTMARK_SERVER_TOKEN.");
    }
    this.#token = token;
    // Odwołanie do globalnego `fetch` odroczone do wywołania — w konstruktorze
    // wymuszałoby jego obecność nawet tam, gdzie klasa tylko sprawdza dane.
    this.#wywolaj = wywolaj ?? ((zasob, opcje) => fetch(zasob, opcje));
  }

  async wyslij(list: List): Promise<void> {
    const odpowiedz = await this.#wywolaj(ADRES_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Postmark-Server-Token": this.#token,
      },
      body: JSON.stringify({
        From: list.od,
        To: list.do,
        ...(list.kopiaUkryta === undefined ? {} : { Bcc: list.kopiaUkryta }),
        ...(list.odpowiedzDo === undefined ? {} : { ReplyTo: list.odpowiedzDo }),
        Subject: list.temat,
        TextBody: list.tresc,
        MessageStream: "outbound",
      }),
      signal: AbortSignal.timeout(LIMIT_CZASU_MS),
    });

    if (!odpowiedz.ok) {
      const tresc = (await odpowiedz.json().catch(() => ({}))) as { Message?: string };
      throw new MailerError(tresc.Message ?? `HTTP ${odpowiedz.status}`);
    }
  }
}
