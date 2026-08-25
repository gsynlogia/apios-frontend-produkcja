import { MailerError, PostmarkMailer } from "@/lib/postmark";
import { TurnstileVerifier } from "@/lib/turnstile";

/** Podstawiona odpowiedź sieciowa — testy nie ruszają prawdziwych usług. */
function odpowiedz(ok: boolean, tresc: unknown = {}) {
  return async () =>
    ({
      ok,
      status: ok ? 200 : 422,
      json: async () => tresc,
    }) as Response;
}

describe("TurnstileVerifier", () => {
  it("powinien potwierdzić poprawny znacznik", async () => {
    const weryfikator = new TurnstileVerifier("sekret", odpowiedz(true, { success: true }));

    await expect(weryfikator.sprawdz("znacznik", "1.2.3.4")).resolves.toBe(true);
  });

  it("powinien odrzucić znacznik, którego Cloudflare nie uznał", async () => {
    const weryfikator = new TurnstileVerifier("sekret", odpowiedz(true, { success: false }));

    await expect(weryfikator.sprawdz("znacznik")).resolves.toBe(false);
  });

  it("powinien odrzucić zgłoszenie bez znacznika, nie pytając Cloudflare", async () => {
    const wywolanie = jest.fn();
    const weryfikator = new TurnstileVerifier("sekret", wywolanie as unknown as typeof fetch);

    await expect(weryfikator.sprawdz("")).resolves.toBe(false);
    expect(wywolanie).not.toHaveBeenCalled();
  });

  it("powinien uznać błąd usługi za brak potwierdzenia", async () => {
    const weryfikator = new TurnstileVerifier("sekret", odpowiedz(false));

    await expect(weryfikator.sprawdz("znacznik")).resolves.toBe(false);
  });

  it("powinien odmówić pracy bez sekretu", () => {
    expect(() => new TurnstileVerifier("")).toThrow(/TURNSTILE_SECRET_KEY/);
  });

  it("powinien dołączyć adres nadawcy tylko wtedy, gdy jest znany", async () => {
    const wywolanie = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>(
      odpowiedz(true, { success: true }) as unknown as typeof fetch,
    );
    const weryfikator = new TurnstileVerifier("sekret", wywolanie as unknown as typeof fetch);

    await weryfikator.sprawdz("znacznik");
    const bezIp = wywolanie.mock.calls[0]?.[1]?.body as FormData;
    expect(bezIp.get("remoteip")).toBeNull();

    await weryfikator.sprawdz("znacznik", "1.2.3.4");
    const zIp = wywolanie.mock.calls[1]?.[1]?.body as FormData;
    expect(zIp.get("remoteip")).toBe("1.2.3.4");
  });
});

describe("PostmarkMailer", () => {
  it("powinien wysłać list z kopią ukrytą i adresem do odpowiedzi", async () => {
    const wywolanie = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>(
      odpowiedz(true) as unknown as typeof fetch,
    );
    const poczta = new PostmarkMailer("token", wywolanie as unknown as typeof fetch);

    await poczta.wyslij({
      od: "noresponse@apios.pl",
      do: "biuro@apios.pl",
      kopiaUkryta: "kopia@example.com",
      odpowiedzDo: "klient@example.com",
      temat: "Zapytanie",
      tresc: "Treść",
    });

    const zadanie = JSON.parse(wywolanie.mock.calls[0]?.[1]?.body as string);
    expect(zadanie).toMatchObject({
      From: "noresponse@apios.pl",
      To: "biuro@apios.pl",
      Bcc: "kopia@example.com",
      ReplyTo: "klient@example.com",
      Subject: "Zapytanie",
    });
  });

  it("powinien pominąć pola nieobowiązkowe, gdy ich nie podano", async () => {
    const wywolanie = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>(
      odpowiedz(true) as unknown as typeof fetch,
    );
    const poczta = new PostmarkMailer("token", wywolanie as unknown as typeof fetch);

    await poczta.wyslij({ od: "a@apios.pl", do: "b@apios.pl", temat: "T", tresc: "C" });

    const zadanie = JSON.parse(wywolanie.mock.calls[0]?.[1]?.body as string);
    expect(zadanie).not.toHaveProperty("Bcc");
    expect(zadanie).not.toHaveProperty("ReplyTo");
  });

  it("powinien zgłosić błąd, gdy poczta odrzuci list", async () => {
    const poczta = new PostmarkMailer("token", odpowiedz(false, { Message: "Nieznany nadawca" }));

    await expect(
      poczta.wyslij({ od: "a@apios.pl", do: "b@apios.pl", temat: "T", tresc: "C" }),
    ).rejects.toThrow(MailerError);
  });

  it("powinien poradzić sobie z odpowiedzią bez opisu błędu", async () => {
    const poczta = new PostmarkMailer("token", async () =>
      ({ ok: false, status: 500, json: async () => { throw new Error("nie JSON"); } }) as unknown as Response,
    );

    await expect(
      poczta.wyslij({ od: "a@apios.pl", do: "b@apios.pl", temat: "T", tresc: "C" }),
    ).rejects.toThrow(/HTTP 500/);
  });

  it("powinien odmówić pracy bez tokenu", () => {
    expect(() => new PostmarkMailer("")).toThrow(/POSTMARK_SERVER_TOKEN/);
  });
});
