import { dlugoscSkrotu, rozkladKafli } from "@/domain/layout";

describe("rozkladKafli", () => {
  it("powinien domknąć każdy rząd do pełnej szerokości siatki", () => {
    for (let liczba = 1; liczba <= 20; liczba += 1) {
      const kafle = rozkladKafli(liczba);
      expect(kafle).toHaveLength(liczba);

      // Sumujemy kolejne kafle: każdy rząd musi wypełnić dwanaście kolumn,
      // inaczej w układzie zostaje dziura — dokładnie to, czego unikamy.
      let wRzedzie = 0;
      for (const szerokosc of kafle) {
        wRzedzie += szerokosc;
        expect(wRzedzie).toBeLessThanOrEqual(12);
        if (wRzedzie === 12) wRzedzie = 0;
      }
      expect(wRzedzie).toBe(0);
    }
  });

  it("powinien dać jeden kafel na całą szerokość, gdy jest tylko jeden", () => {
    expect(rozkladKafli(1)).toEqual([12]);
  });

  it("powinien dać dwóm kaflom różną szerokość, nie po połowie", () => {
    // Dwa równe kafle obok siebie to znowu symetria „od linijki".
    expect(rozkladKafli(2)).toEqual([8, 4]);
  });

  it("powinien zacząć od kafla dużego i mniejszego obok niego", () => {
    // Rząd „jeden duży plus jeden mniejszy" łamie rytm równych kwadratów
    // od razu na starcie — inaczej pierwsze wrażenie to znowu tabela.
    expect(rozkladKafli(7).slice(0, 2)).toEqual([8, 4]);
  });

  it("powinien mieszać rozmiary, a nie powtarzać jednego", () => {
    const kafle = rozkladKafli(9);
    expect(new Set(kafle).size).toBeGreaterThan(1);
  });

  it("powinien zwrócić pustą listę dla zera", () => {
    expect(rozkladKafli(0)).toEqual([]);
  });

  it("powinien poradzić sobie z liczbą ujemną", () => {
    expect(rozkladKafli(-3)).toEqual([]);
  });
});

describe("dlugoscSkrotu", () => {
  it("powinien dać szerszemu kaflowi więcej tekstu", () => {
    expect(dlugoscSkrotu(8)).toBeGreaterThan(dlugoscSkrotu(4));
    expect(dlugoscSkrotu(12)).toBeGreaterThan(dlugoscSkrotu(8));
  });

  it("powinien różnicować długość także w obrębie tej samej szerokości", () => {
    // Gdyby wszystkie kafle tej samej szerokości miały tyle samo znaków,
    // ich wysokości znów zrównałyby się co do piksela.
    const dlugosci = [0, 1, 2, 3].map((pozycja) => dlugoscSkrotu(4, pozycja));
    expect(new Set(dlugosci).size).toBeGreaterThan(1);
  });

  it("powinien zwracać powtarzalny wynik dla tych samych argumentów", () => {
    expect(dlugoscSkrotu(4, 2)).toBe(dlugoscSkrotu(4, 2));
  });
});
