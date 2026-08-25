import { ContactMessage, ValidationError } from "@/domain/contact";

/** Poprawny komplet danych — testy zmieniają w nim po jednym polu naraz. */
function dane(zmiany: Record<string, unknown> = {}) {
  return {
    imie: "Anna Kowalska",
    email: "anna@example.com",
    telefon: "+48 601 234 567",
    temat: "Pozycjonowanie sklepu",
    wiadomosc: "Chcemy poprawić widoczność sklepu w wyszukiwarce. Proszę o kontakt.",
    zgoda: true,
    pulapka: "",
    ...zmiany,
  };
}

describe("ContactMessage.utworz", () => {
  it("powinien przyjąć poprawne zgłoszenie", () => {
    const wiadomosc = ContactMessage.utworz(dane());

    expect(wiadomosc.temat).toBe("Pozycjonowanie sklepu");
    expect(wiadomosc.email).toBe("anna@example.com");
  });

  it("powinien przyciąć białe znaki z brzegów", () => {
    const wiadomosc = ContactMessage.utworz(dane({ imie: "  Anna  ", email: " anna@example.com " }));

    expect(wiadomosc.imie).toBe("Anna");
    expect(wiadomosc.email).toBe("anna@example.com");
  });

  it("powinien sprowadzić adres do małych liter", () => {
    expect(ContactMessage.utworz(dane({ email: "Anna@Example.COM" })).email).toBe(
      "anna@example.com",
    );
  });

  it("powinien uznać telefon za pole nieobowiązkowe", () => {
    expect(ContactMessage.utworz(dane({ telefon: "" })).telefon).toBeNull();
    expect(ContactMessage.utworz(dane({ telefon: undefined })).telefon).toBeNull();
  });

  it.each([
    ["imie", ""],
    ["imie", "A"],
    ["imie", "x".repeat(81)],
    ["email", "anna"],
    ["email", "anna@"],
    ["email", "anna@example"],
    ["email", `${"x".repeat(250)}@example.com`],
    ["temat", "ab"],
    ["temat", "x".repeat(141)],
    ["wiadomosc", "za krótka"],
    ["wiadomosc", "x".repeat(3001)],
    ["telefon", "numer telefonu słownie"],
  ])("powinien odrzucić %s o wartości nie do przyjęcia", (pole, wartosc) => {
    expect(() => ContactMessage.utworz(dane({ [pole]: wartosc }))).toThrow(ValidationError);
  });

  it("powinien wskazać w błędzie pole, które zawiodło", () => {
    try {
      ContactMessage.utworz(dane({ email: "anna", wiadomosc: "krótko" }));
      throw new Error("walidacja powinna była odrzucić dane");
    } catch (blad) {
      expect(blad).toBeInstanceOf(ValidationError);
      expect((blad as ValidationError).pola).toEqual(["email", "wiadomosc"]);
    }
  });

  it("powinien wymagać zgody na kontakt", () => {
    expect(() => ContactMessage.utworz(dane({ zgoda: false }))).toThrow(ValidationError);
    expect(() => ContactMessage.utworz(dane({ zgoda: "tak" }))).toThrow(ValidationError);
  });

  it("powinien odrzucić zgłoszenie, w którym wypełniono pułapkę na roboty", () => {
    // Pole ukryte przed człowiekiem. Wypełnia je tylko automat czytający HTML.
    expect(() => ContactMessage.utworz(dane({ pulapka: "https://spam.example" }))).toThrow(
      ValidationError,
    );
  });

  it("powinien odrzucić dane, które nie są obiektem", () => {
    expect(() => ContactMessage.utworz(null as unknown as Record<string, unknown>)).toThrow(
      ValidationError,
    );
  });

  it("powinien odrzucić próbę wstrzyknięcia nagłówka w temat", () => {
    // Temat trafia do nagłówka listu — znak nowej linii pozwoliłby dopisać
    // własne nagłówki (np. kolejnego odbiorcę).
    expect(() => ContactMessage.utworz(dane({ temat: "Oferta\nBcc: kto@example.com" }))).toThrow(
      ValidationError,
    );
  });
});

describe("ContactMessage — treść listu", () => {
  it("powinien złożyć list z danymi nadawcy i wiadomością", () => {
    const tresc = ContactMessage.utworz(dane()).tresc();

    expect(tresc).toContain("Anna Kowalska");
    expect(tresc).toContain("anna@example.com");
    expect(tresc).toContain("+48 601 234 567");
    expect(tresc).toContain("Chcemy poprawić widoczność");
  });

  it("powinien pominąć wiersz telefonu, gdy nikt go nie podał", () => {
    const tresc = ContactMessage.utworz(dane({ telefon: "" })).tresc();

    expect(tresc).not.toContain("Telefon");
  });
});
