"use client";

import { useCallback, useState } from "react";

/**
 * Ustawienia dostępności: wielkość tekstu, kontrast i podkreślenia odnośników.
 *
 * Stan mieszka na elemencie `<html>` jako atrybuty `data-*`, bo to one sterują
 * regułami w `globals.css`. Kopia trafia do pamięci przeglądarki, żeby wybór
 * przetrwał zamknięcie strony — osoba, która raz powiększyła tekst, nie ma
 * powodu robić tego przy każdej wizycie.
 *
 * Wzorzec: pojedyncze źródło prawdy w drzewie dokumentu.
 * Powód: gdyby stan żył wyłącznie w komponencie, ustawienia znikałyby przy
 * każdym przejściu między podstronami.
 */

export type WielkoscTekstu = "zwykly" | "duzy" | "bardzo-duzy";

/**
 * Warianty kontrastu.
 *
 * `zolty` to czarne tło i żółty tekst — standardowy tryb dla osób słabowidzących,
 * znany im z serwisów publicznych. `systemowy` nie narzuca niczego: podnosi
 * kontrast dopiero wtedy, gdy system operacyjny o to prosi.
 */
export type WariantKontrastu = "zwykly" | "wysoki" | "zolty" | "systemowy";

export interface Ustawienia {
  tekst: WielkoscTekstu;
  kontrast: WariantKontrastu;
  podkreslenia: boolean;
}

export const DOMYSLNE: Ustawienia = {
  tekst: "zwykly",
  kontrast: "zwykly",
  podkreslenia: false,
};

export const WIELKOSCI: readonly WielkoscTekstu[] = ["zwykly", "duzy", "bardzo-duzy"];

const KLUCZ = "apios-dostepnosc";

/** Zapisuje ustawienia w drzewie dokumentu i w pamięci przeglądarki. */
function zastosuj(ustawienia: Ustawienia): void {
  const html = document.documentElement;
  html.dataset.tekst = ustawienia.tekst;
  html.dataset.kontrast = ustawienia.kontrast;
  html.dataset.podkreslenia = ustawienia.podkreslenia ? "tak" : "nie";

  try {
    localStorage.setItem(KLUCZ, JSON.stringify(ustawienia));
  } catch {
    // Pamięć przeglądarki bywa wyłączona (tryb prywatny, polityka firmowa).
    // Ustawienia działają wtedy do końca wizyty i to wystarczy — brak zapisu
    // nie może odbierać nikomu możliwości powiększenia tekstu.
  }
}

/** Sprawdza, czy wartość jest jednym z dozwolonych wariantów kontrastu. */
function wariantKontrastu(wartosc: unknown): WariantKontrastu {
  return wartosc === "wysoki" || wartosc === "zolty" || wartosc === "systemowy"
    ? wartosc
    : "zwykly";
}

/** Odczytuje zapisane ustawienia; przy braku albo błędzie zwraca domyślne. */
export function odczytaj(): Ustawienia {
  try {
    const zapis = localStorage.getItem(KLUCZ);
    if (zapis === null) {
      return DOMYSLNE;
    }
    const dane = JSON.parse(zapis) as Partial<Ustawienia>;
    return {
      tekst:
        dane.tekst === "duzy" || dane.tekst === "bardzo-duzy" ? dane.tekst : DOMYSLNE.tekst,
      kontrast: wariantKontrastu(dane.kontrast),
      podkreslenia: dane.podkreslenia === true,
    };
  } catch {
    return DOMYSLNE;
  }
}

export interface SterowanieDostepnoscia {
  ustawienia: Ustawienia;
  ustawTekst: (wielkosc: WielkoscTekstu) => void;
  /** Przesuwa wielkość o krok w górę lub w dół, zatrzymując się na krańcach. */
  zmienTekst: (kierunek: 1 | -1) => void;
  ustawKontrast: (wariant: WariantKontrastu) => void;
  /** Włącza tryb żółto-czarny albo wraca do zwykłego. */
  przelaczZolty: () => void;
  przelaczPodkreslenia: () => void;
  przywrocDomyslne: () => void;
}

export function useDostepnosc(): SterowanieDostepnoscia {
  // Odczyt leniwy, raz przy pierwszym renderze. Na serwerze pamięci przeglądarki
  // nie ma, więc zwracamy ustawienia domyślne.
  const [ustawienia, setUstawienia] = useState<Ustawienia>(() =>
    typeof document === "undefined" ? DOMYSLNE : odczytaj(),
  );

  const zmien = useCallback((nowe: Ustawienia) => {
    setUstawienia(nowe);
    zastosuj(nowe);
  }, []);

  return {
    ustawienia,
    ustawTekst: (tekst) => zmien({ ...ustawienia, tekst }),
    zmienTekst: (kierunek) => {
      const teraz = WIELKOSCI.indexOf(ustawienia.tekst);
      const nastepny = Math.min(WIELKOSCI.length - 1, Math.max(0, teraz + kierunek));
      zmien({ ...ustawienia, tekst: WIELKOSCI[nastepny] ?? ustawienia.tekst });
    },
    ustawKontrast: (kontrast) => zmien({ ...ustawienia, kontrast }),
    przelaczZolty: () =>
      zmien({ ...ustawienia, kontrast: ustawienia.kontrast === "zolty" ? "zwykly" : "zolty" }),
    przelaczPodkreslenia: () => zmien({ ...ustawienia, podkreslenia: !ustawienia.podkreslenia }),
    przywrocDomyslne: () => zmien(DOMYSLNE),
  };
}
