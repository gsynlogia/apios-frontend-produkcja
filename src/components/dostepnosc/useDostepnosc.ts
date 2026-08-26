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

export interface Ustawienia {
  tekst: WielkoscTekstu;
  kontrast: boolean;
  podkreslenia: boolean;
}

export const DOMYSLNE: Ustawienia = {
  tekst: "zwykly",
  kontrast: false,
  podkreslenia: false,
};

const KLUCZ = "apios-dostepnosc";

/** Zapisuje ustawienia w drzewie dokumentu i w pamięci przeglądarki. */
function zastosuj(ustawienia: Ustawienia): void {
  const html = document.documentElement;
  html.dataset.tekst = ustawienia.tekst;
  html.dataset.kontrast = ustawienia.kontrast ? "wysoki" : "zwykly";
  html.dataset.podkreslenia = ustawienia.podkreslenia ? "tak" : "nie";

  try {
    localStorage.setItem(KLUCZ, JSON.stringify(ustawienia));
  } catch {
    // Pamięć przeglądarki bywa wyłączona (tryb prywatny, polityka firmowa).
    // Ustawienia działają wtedy do końca wizyty i to wystarczy — brak zapisu
    // nie może odbierać nikomu możliwości powiększenia tekstu.
  }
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
      kontrast: dane.kontrast === true,
      podkreslenia: dane.podkreslenia === true,
    };
  } catch {
    return DOMYSLNE;
  }
}

export interface SterowanieDostepnoscia {
  ustawienia: Ustawienia;
  ustawTekst: (wielkosc: WielkoscTekstu) => void;
  przelaczKontrast: () => void;
  przelaczPodkreslenia: () => void;
  przywrocDomyslne: () => void;
}

export function useDostepnosc(): SterowanieDostepnoscia {
  // Odczyt leniwy, raz przy pierwszym renderze. Na serwerze pamięci przeglądarki
  // nie ma, więc zwracamy ustawienia domyślne — i to nie powoduje rozjazdu przy
  // uwodnieniu, bo zawartość panelu renderuje się dopiero po jego otwarciu,
  // czyli zawsze już w przeglądarce.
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
    przelaczKontrast: () => zmien({ ...ustawienia, kontrast: !ustawienia.kontrast }),
    przelaczPodkreslenia: () => zmien({ ...ustawienia, podkreslenia: !ustawienia.podkreslenia }),
    przywrocDomyslne: () => zmien(DOMYSLNE),
  };
}
