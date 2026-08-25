"use client";

import { useEffect, useId, useRef } from "react";

/**
 * Pole ochronne Cloudflare Turnstile.
 *
 * Powód obecności: bez niego formularz zbiera spam automatów w ciągu kilku dni.
 * Turnstile robi to, co reCAPTCHA, ale nie śledzi człowieka między stronami
 * i w większości przypadków nie każe niczego klikać — sprawdza przeglądarkę
 * w tle i sam wystawia znacznik.
 *
 * Znacznik trafia do formularza, a serwer i tak potwierdza go u Cloudflare.
 * Ten komponent jest więc wygodą dla człowieka, nie zabezpieczeniem samym w sobie.
 */

const ADRES_SKRYPTU = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileApi {
  render: (
    element: HTMLElement,
    opcje: {
      sitekey: string;
      language?: string;
      callback: (znacznik: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (id: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Ładuje skrypt Cloudflare raz na całą stronę i czeka, aż będzie gotowy. */
function wczytajSkrypt(): Promise<void> {
  const istniejacy = document.querySelector<HTMLScriptElement>(`script[src="${ADRES_SKRYPTU}"]`);
  if (istniejacy !== null) {
    return window.turnstile === undefined
      ? new Promise((gotowe) => istniejacy.addEventListener("load", () => gotowe(), { once: true }))
      : Promise.resolve();
  }

  return new Promise((gotowe, blad) => {
    const skrypt = document.createElement("script");
    skrypt.src = ADRES_SKRYPTU;
    skrypt.async = true;
    skrypt.addEventListener("load", () => gotowe(), { once: true });
    skrypt.addEventListener("error", () => blad(new Error("Nie udało się wczytać Turnstile.")), {
      once: true,
    });
    document.head.append(skrypt);
  });
}

export interface TurnstileWidgetProps {
  /** Klucz publiczny widgetu. Pusty = ochrona wyłączona (środowisko lokalne). */
  siteKey: string;
  language: string;
  /** Dostaje znacznik po potwierdzeniu; `null`, gdy znacznik wygasł lub padł błąd. */
  onZnacznik: (znacznik: string | null) => void;
}

export function TurnstileWidget({ siteKey, language, onZnacznik }: TurnstileWidgetProps) {
  const gniazdo = useRef<HTMLDivElement>(null);
  const identyfikator = useId();
  // Referencja zamiast zależności efektu: gdyby funkcja z góry była tworzona
  // przy każdym renderze, widget kasowałby się i stawiał od nowa po każdym
  // wciśnięciu klawisza w formularzu. Podmiana idzie przez efekt, bo w trakcie
  // renderu React zabrania dotykać referencji.
  const powiadom = useRef(onZnacznik);
  useEffect(() => {
    powiadom.current = onZnacznik;
  }, [onZnacznik]);

  useEffect(() => {
    if (siteKey === "" || gniazdo.current === null) {
      return;
    }

    const element = gniazdo.current;
    let widget: string | null = null;
    let odmontowany = false;

    void wczytajSkrypt()
      .then(() => {
        if (odmontowany || window.turnstile === undefined) {
          return;
        }
        widget = window.turnstile.render(element, {
          sitekey: siteKey,
          language,
          callback: (znacznik) => powiadom.current(znacznik),
          "expired-callback": () => powiadom.current(null),
          "error-callback": () => powiadom.current(null),
        });
      })
      .catch(() => powiadom.current(null));

    return () => {
      odmontowany = true;
      if (widget !== null) {
        window.turnstile?.remove(widget);
      }
    };
  }, [siteKey, language]);

  if (siteKey === "") {
    return null;
  }

  // Widget Cloudflare ma stałą szerokość 300 px i nie da się jej zmienić.
  // Na ekranie 320 px szerokim zostaje po marginesach mniej miejsca, więc bez
  // pomniejszenia strona zaczynałaby się przewijać w bok. Skalujemy od lewej
  // krawędzi, żeby pole zostało wyrównane do reszty formularza.
  return (
    <div className="w-full overflow-hidden">
      <div
        ref={gniazdo}
        id={`turnstile-${identyfikator}`}
        className="min-h-[65px] origin-top-left max-[389px]:scale-[0.82]"
      />
    </div>
  );
}
