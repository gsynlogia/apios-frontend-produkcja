/**
 * Ograniczenie tempa zgłoszeń z jednego adresu.
 *
 * Powód obecności: Turnstile odsiewa automaty, ale nie powstrzyma człowieka
 * (ani skryptu z przeglądarką), który wyśle formularz sto razy pod rząd.
 * Ta klasa jest drugą warstwą: pilnuje, ile zgłoszeń padło z jednego adresu
 * w oknie czasu, i odmawia przyjęcia kolejnych.
 *
 * Wzorzec: okno przesuwne trzymane w pamięci procesu.
 * Powód: serwis chodzi w jednym kontenerze, więc pamięć procesu wystarczy.
 * Baza albo Redis byłyby tu osobną usługą do utrzymania bez żadnego zysku.
 * Przy wielu kopiach serwisu trzeba to będzie zamienić na wspólny magazyn —
 * dlatego cała wiedza o zliczaniu siedzi w tej jednej klasie.
 */

/** Zegar wstrzykiwany, żeby testy nie musiały czekać w czasie rzeczywistym. */
export type Zegar = () => number;

export interface LimitOptions {
  /** Ile zgłoszeń wolno wysłać w oknie. */
  limit: number;
  /** Długość okna w milisekundach. */
  oknoMs: number;
  zegar?: Zegar;
}

export class LicznikZgloszen {
  readonly #limit: number;
  readonly #oknoMs: number;
  readonly #zegar: Zegar;
  readonly #historia = new Map<string, number[]>();

  constructor({ limit, oknoMs, zegar = Date.now }: LimitOptions) {
    this.#limit = limit;
    this.#oknoMs = oknoMs;
    this.#zegar = zegar;
  }

  /**
   * Zapisuje zgłoszenie i mówi, czy mieści się w limicie.
   *
   * @param klucz - adres nadawcy albo inny identyfikator źródła
   * @returns `true`, gdy zgłoszenie wolno obsłużyć
   */
  przyjmij(klucz: string): boolean {
    const teraz = this.#zegar();
    const granica = teraz - this.#oknoMs;
    const wpisy = (this.#historia.get(klucz) ?? []).filter((czas) => czas > granica);

    if (wpisy.length >= this.#limit) {
      this.#historia.set(klucz, wpisy);
      return false;
    }

    wpisy.push(teraz);
    this.#historia.set(klucz, wpisy);
    this.#sprzatnij(granica);
    return true;
  }

  /**
   * Usuwa adresy, po których nie został już żaden świeży wpis.
   *
   * Bez tego mapa rosłaby przez cały czas życia procesu — każdy nowy adres
   * zostawiałby w niej ślad na zawsze.
   */
  #sprzatnij(granica: number): void {
    for (const [klucz, wpisy] of this.#historia) {
      if (wpisy.every((czas) => czas <= granica)) {
        this.#historia.delete(klucz);
      }
    }
  }
}
