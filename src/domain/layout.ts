/**
 * Rozkład kafli w siatce dwunastokolumnowej.
 *
 * Powód obecności: siatka trzech równych kolumn układa stronę w tabelę —
 * każdy kafel tej samej szerokości, tej samej wysokości, wszystko „od linijki".
 * Do tego ostatni rząd zostaje niepełny i po prawej zieje pustka.
 *
 * Ta funkcja rozdaje kaflom różne szerokości według powtarzalnego rytmu i
 * pilnuje jednej rzeczy bezwzględnie: KAŻDY rząd sumuje się do dwunastu kolumn.
 * Dzięki temu układ domyka się przy dowolnej liczbie kafli — także wtedy, gdy
 * dojdzie dziewiąty obszar oferty albo ubędzie któryś z obecnych.
 *
 * Wzorzec: strategia rozkładu wydzielona z komponentu.
 * Powód: to jest reguła układu, nie znaczniki. Da się ją sprawdzić testem
 * dla każdej liczby kafli, czego o gotowym widoku powiedzieć się nie da.
 */

/** Szerokość siatki w kolumnach. */
const KOLUMNY = 12;

/**
 * Rytm rzędów. Każdy wpis to jeden rząd, a liczby to szerokości kafli w nim.
 * Suma każdego rzędu musi wynosić dokładnie {@link KOLUMNY}.
 */
const RYTM: readonly (readonly number[])[] = [
  [8, 4],
  [4, 4, 4],
  [6, 6],
  [4, 8],
];

/** Dzieli szerokość siatki równo między pozostałe kafle ostatniego rzędu. */
function domknijRzad(ile: number): number[] {
  const szerokosc = Math.floor(KOLUMNY / ile);
  const reszta = KOLUMNY - szerokosc * ile;
  // Nadmiar kolumn dokładamy do pierwszego kafla — inaczej rząd byłby węższy
  // niż siatka i po prawej zostałaby dziura.
  return Array.from({ length: ile }, (_, i) => (i === 0 ? szerokosc + reszta : szerokosc));
}

/**
 * Zwraca szerokości kolejnych kafli w kolumnach siatki.
 *
 * @param liczba - ile kafli trzeba ułożyć
 * @returns lista szerokości; każdy rząd sumuje się do pełnej szerokości siatki
 */
export function rozkladKafli(liczba: number): number[] {
  if (liczba <= 0) {
    return [];
  }

  const wynik: number[] = [];
  let rzad = 0;

  while (wynik.length < liczba) {
    const wzorzec = RYTM[rzad % RYTM.length] ?? [];
    const zostalo = liczba - wynik.length;

    if (zostalo < wzorzec.length) {
      wynik.push(...domknijRzad(zostalo));
      break;
    }

    wynik.push(...wzorzec);
    rzad += 1;
  }

  return wynik;
}

/** Ile znaków skrótu mieści kafel danej szerokości — wartości bazowe. */
const BAZA_SKROTU: Record<number, number> = { 4: 105, 6: 150, 8: 190, 12: 240 };

/**
 * Odchylenia dokładane po kolei, żeby dwa kafle tej samej szerokości nie miały
 * dokładnie tego samego tekstu. Bez tego wysokości zrównują się co do piksela
 * i wraca wrażenie tabeli.
 */
const ODCHYLENIA = [0, 28, -18, 14, -8, 22];

/**
 * Długość skrótu opisu dla kafla.
 *
 * @param szerokosc - szerokość kafla w kolumnach siatki
 * @param pozycja - numer kafla na liście; różnicuje długość w obrębie szerokości
 */
export function dlugoscSkrotu(szerokosc: number, pozycja = 0): number {
  const baza = BAZA_SKROTU[szerokosc] ?? BAZA_SKROTU[4];
  const odchylenie = ODCHYLENIA[pozycja % ODCHYLENIA.length] ?? 0;
  return Math.max(80, (baza ?? 105) + odchylenie);
}

/**
 * Skraca tekst do podanej długości, ucinając na granicy słowa.
 *
 * Powód obecności: ucięcie w połowie wyrazu wygląda na błąd, a nie na zamiar.
 * Gdy tekst jest krótszy niż limit, zostaje bez zmian i bez wielokropka.
 */
export function skroc(tekst: string, limit: number): string {
  if (tekst.length <= limit) {
    return tekst;
  }
  const uciety = tekst.slice(0, limit);
  const spacja = uciety.lastIndexOf(" ");
  return `${(spacja > limit * 0.6 ? uciety.slice(0, spacja) : uciety).trimEnd()}…`;
}
