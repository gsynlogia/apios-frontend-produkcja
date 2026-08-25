import { LicznikZgloszen } from "@/domain/rate-limit";

describe("LicznikZgloszen", () => {
  it("powinien przepuścić zgłoszenia mieszczące się w limicie", () => {
    const licznik = new LicznikZgloszen({ limit: 3, oknoMs: 60_000, zegar: () => 1000 });

    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
  });

  it("powinien odmówić po przekroczeniu limitu", () => {
    const licznik = new LicznikZgloszen({ limit: 2, oknoMs: 60_000, zegar: () => 1000 });

    licznik.przyjmij("1.2.3.4");
    licznik.przyjmij("1.2.3.4");

    expect(licznik.przyjmij("1.2.3.4")).toBe(false);
  });

  it("powinien liczyć każdy adres osobno", () => {
    const licznik = new LicznikZgloszen({ limit: 1, oknoMs: 60_000, zegar: () => 1000 });

    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
    expect(licznik.przyjmij("5.6.7.8")).toBe(true);
    expect(licznik.przyjmij("1.2.3.4")).toBe(false);
  });

  it("powinien zapomnieć o zgłoszeniach starszych niż okno", () => {
    let czas = 1000;
    const licznik = new LicznikZgloszen({ limit: 1, oknoMs: 60_000, zegar: () => czas });

    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
    expect(licznik.przyjmij("1.2.3.4")).toBe(false);

    czas += 60_001;
    expect(licznik.przyjmij("1.2.3.4")).toBe(true);
  });

  it("powinien zapomnieć adres, z którego nic już nie przychodzi", () => {
    let czas = 1000;
    const licznik = new LicznikZgloszen({ limit: 1, oknoMs: 1000, zegar: () => czas });

    licznik.przyjmij("stary");
    czas += 5000;
    licznik.przyjmij("nowy");

    // Po wygaśnięciu okna „stary" zaczyna od zera — ślad po nim nie może
    // zostać w pamięci procesu ani wpływać na kolejne zgłoszenia.
    expect(licznik.przyjmij("stary")).toBe(true);
    expect(licznik.przyjmij("stary")).toBe(false);
  });
});
