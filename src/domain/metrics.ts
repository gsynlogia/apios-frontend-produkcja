import type { Localized, Locale } from "@/content/types";

/**
 * Panel metryk — powtarzalny element wizualny serwisu: tytuł, kilka wierszy
 * „etykieta / wartość / pasek wypełnienia" i opcjonalny przypis.
 *
 * Powód obecności: w makiecie ten sam panel występuje siedem razy (po jednym
 * na obszar oferty) i różni się wyłącznie danymi. Trzymanie go jako modelu,
 * a nie jako siedmiu wariantów komponentu, sprawia że dodanie kolejnego
 * obszaru to jeden obiekt danych, nie nowy kawałek widoku.
 */

/** Wiersz panelu w postaci gotowej do wyświetlenia. */
export interface IMetricRow {
  readonly label: Localized;
  /** Wartość tak, jak ma zostać wypisana: „92%", „100", „24/7". */
  readonly value: string;
  /** Wypełnienie paska w zakresie 0–1. */
  readonly ratio: number;
}

/** Dane wejściowe wiersza — bez wyliczonego wypełnienia. */
export interface MetricRowInput {
  label: Localized;
  value: string;
}

const FULL = 1;
const PERCENT_MAX = 100;

/**
 * Wiersz panelu metryk.
 *
 * Wypełnienie paska wyliczane jest z wypisywanej wartości, żeby dane nie
 * musiały powtarzać tej samej liczby dwa razy (raz do wyświetlenia, raz do
 * szerokości paska) — a więc żeby nie dało się ich rozjechać.
 */
export class MetricRow implements IMetricRow {
  readonly label: Localized;
  readonly value: string;
  readonly ratio: number;

  constructor(input: MetricRowInput) {
    this.label = input.label;
    this.value = input.value;
    this.ratio = MetricRow.deriveRatio(input.value);
  }

  /**
   * Zamienia wypisywaną wartość na wypełnienie paska.
   *
   * Reguły: „92%" i „92" (skala 0–100) dają 0,92. Wszystko, co nie jest
   * samą liczbą — na przykład „24/7" — oznacza stan pełny; pasek jest wtedy
   * informacją „to działa bez ograniczeń", a nie zmyśloną liczbą.
   *
   * Dopasowanie musi obejmować CAŁY napis. Wyciąganie pierwszej liczby
   * z brzegu dałoby dla „24/7" wynik 24 %, czyli pasek zaprzeczający treści.
   */
  static deriveRatio(value: string): number {
    const match = /^(\d+(?:[.,]\d+)?)\s*%?$/.exec(value.trim());
    if (match === null) {
      return FULL;
    }
    const numeric = Number.parseFloat(match[1].replace(",", "."));
    return Math.min(FULL, Math.max(0, numeric / PERCENT_MAX));
  }

  /** Wypełnienie jako procent — gotowe do wstawienia w styl inline. */
  get percent(): number {
    return Math.round(this.ratio * PERCENT_MAX);
  }

  labelFor(locale: Locale): string {
    return this.label[locale];
  }
}

/** Dane wejściowe panelu. */
export interface MetricPanelInput {
  title: Localized;
  rows: MetricRowInput[];
  note?: Localized;
}

/** Panel metryk gotowy do wyświetlenia. */
export class MetricPanel {
  readonly title: Localized;
  readonly rows: readonly MetricRow[];
  readonly note?: Localized;

  constructor(input: MetricPanelInput) {
    this.title = input.title;
    this.rows = input.rows.map((row) => new MetricRow(row));
    this.note = input.note;
  }

  titleFor(locale: Locale): string {
    return this.title[locale];
  }

  noteFor(locale: Locale): string | undefined {
    return this.note?.[locale];
  }
}
