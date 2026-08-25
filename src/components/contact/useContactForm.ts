"use client";

import { useState } from "react";

/**
 * Stan formularza kontaktowego i wysyłka zgłoszenia.
 *
 * Powód wydzielenia: komponent formularza opisuje układ pól, a to, co dzieje
 * się po naciśnięciu „wyślij”, jest osobną odpowiedzialnością — łatwiej ją
 * przeczytać i przetestować, kiedy nie przeplata się ze znacznikami.
 */

export type StanWysylki = "gotowy" | "wysylanie" | "wyslany";

export const POLA_FORMULARZA = [
  "imie",
  "email",
  "telefon",
  "temat",
  "wiadomosc",
  "zgoda",
] as const;

export type PoleFormularza = (typeof POLA_FORMULARZA)[number];
export type PowodBledu = "weryfikacja" | "limit" | "walidacja" | "serwer" | "format";

interface OdpowiedzTrasy {
  blad?: PowodBledu;
  pola?: PoleFormularza[];
}

export interface ContactFormState {
  stan: StanWysylki;
  bledy: readonly PoleFormularza[];
  powod: PowodBledu | null;
  ustawZnacznik: (znacznik: string | null) => void;
  wyslij: (zdarzenie: React.FormEvent<HTMLFormElement>) => Promise<void>;
  zacznijOdNowa: () => void;
}

/** Buduje ciało żądania z pól formularza. Temat z góry ma pierwszeństwo. */
function cialoZadania(dane: FormData, temat: string | undefined, znacznik: string) {
  return {
    imie: dane.get("imie"),
    email: dane.get("email"),
    telefon: dane.get("telefon"),
    temat: temat ?? dane.get("temat"),
    wiadomosc: dane.get("wiadomosc"),
    zgoda: dane.get("zgoda") === "on",
    pulapka: dane.get("firma"),
    turnstile: znacznik,
  };
}

export function useContactForm(temat?: string): ContactFormState {
  const [stan, setStan] = useState<StanWysylki>("gotowy");
  const [znacznik, setZnacznik] = useState<string | null>(null);
  const [bledy, setBledy] = useState<readonly PoleFormularza[]>([]);
  const [powod, setPowod] = useState<PowodBledu | null>(null);

  async function wyslij(zdarzenie: React.FormEvent<HTMLFormElement>): Promise<void> {
    zdarzenie.preventDefault();
    const dane = new FormData(zdarzenie.currentTarget);
    setStan("wysylanie");
    setBledy([]);
    setPowod(null);

    try {
      const odpowiedz = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cialoZadania(dane, temat, znacznik ?? "")),
      });

      if (odpowiedz.ok) {
        setStan("wyslany");
        return;
      }

      const wynik = (await odpowiedz.json().catch(() => ({}))) as OdpowiedzTrasy;
      setBledy(wynik.pola ?? []);
      setPowod(wynik.blad ?? "serwer");
      setStan("gotowy");
    } catch {
      setPowod("serwer");
      setStan("gotowy");
    }
  }

  return {
    stan,
    bledy,
    powod,
    ustawZnacznik: setZnacznik,
    wyslij,
    zacznijOdNowa: () => setStan("gotowy"),
  };
}
