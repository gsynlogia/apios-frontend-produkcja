import { LICZBA_ODCIENI, odcien } from "@/lib/odcienie";

describe("odcien", () => {
  it("powinien powtarzać się cyklicznie", () => {
    expect(odcien(0)).toEqual(odcien(LICZBA_ODCIENI));
    expect(odcien(1)).toEqual(odcien(LICZBA_ODCIENI + 1));
  });

  it("powinien dać sąsiednim pozycjom różne barwy", () => {
    expect(odcien(0)).not.toEqual(odcien(1));
    expect(odcien(1)).not.toEqual(odcien(2));
  });

  it("powinien zacząć od akcentu marki", () => {
    // Pierwszy kafel to nadal granat i błękit — kolory pomocnicze wchodzą
    // dopiero dalej, żeby nie przykryły tożsamości marki.
    expect(odcien(0)).toEqual({ tlo: "bg-tint", ikona: "text-accent" });
  });

  it("powinien poradzić sobie z pozycją ujemną i ułamkową", () => {
    expect(odcien(-3)).toEqual(odcien(3));
    expect(odcien(2.7)).toEqual(odcien(2));
  });

  it("powinien zawsze zwrócić komplet klas", () => {
    for (let i = 0; i < 20; i += 1) {
      const wynik = odcien(i);
      expect(wynik.tlo).toMatch(/^bg-/);
      expect(wynik.ikona).toMatch(/^text-/);
    }
  });
});
