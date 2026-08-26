/**
 * Odcienie akcentu dla kafli i ikon.
 *
 * Powód obecności: serwis stał na jednym kolorze akcentu i przez to wszystkie
 * kafle wyglądały identycznie — oko nie miało ich jak rozróżnić, a strona
 * czytała się jak formularz urzędowy. Cztery barwy rozdzielane po kolei robią
 * z listy usług coś, po czym da się nawigować wzrokiem.
 *
 * 🔴 To NIE zmiana kolorów marki. Granat i błękit zostają wiodące; te odcienie
 * wchodzą wyłącznie na małe powierzchnie: tło ikony, kropkę, plakietkę.
 * Kontrast każdej pary sprawdzony w `globals.css`.
 */

export interface Odcien {
  /** Klasa tła — bardzo jasna powierzchnia pod ikoną. */
  tlo: string;
  /** Klasa koloru samej ikony. */
  ikona: string;
}

const ODCIENIE: readonly Odcien[] = [
  { tlo: "bg-tint", ikona: "text-accent" },
  { tlo: "bg-amber-soft", ikona: "text-amber" },
  { tlo: "bg-green-soft", ikona: "text-green" },
  { tlo: "bg-violet-soft", ikona: "text-violet" },
  { tlo: "bg-coral-soft", ikona: "text-coral" },
];

/**
 * Zwraca odcień dla elementu o danej pozycji na liście.
 *
 * Kolejność jest stała i powtarzalna — ten sam obszar oferty dostaje ten sam
 * kolor przy każdym renderowaniu, więc klient zapamiętuje go razem z usługą.
 */
export function odcien(pozycja: number): Odcien {
  const bezpieczna = Math.abs(Math.trunc(pozycja));
  return ODCIENIE[bezpieczna % ODCIENIE.length] ?? ODCIENIE[0]!;
}

/** Ile różnych odcieni jest w rotacji — przydatne w testach. */
export const LICZBA_ODCIENI = ODCIENIE.length;
