"use client";

import { Accessibility, Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { cn } from "@/lib/utils";
import { useDostepnosc, type WielkoscTekstu } from "./useDostepnosc";

/**
 * Panel ułatwień dostępu — wielkość tekstu, kontrast, podkreślenia odnośników.
 *
 * Powód obecności: część osób nie widzi drobnego druku i nie zna skrótu
 * przeglądarki do powiększania strony. Przycisk na stronie daje im to samo
 * bez uczenia się czegokolwiek, a wybór zostaje zapamiętany na kolejne wizyty.
 *
 * Panel jest zwykłym elementem strony, nie oknem systemowym: da się go obsłużyć
 * klawiaturą, zamknąć klawiszem Escape i kliknięciem poza nim.
 */

const ROZMIARY: readonly { wartosc: WielkoscTekstu; klucz: "a11yTextNormal" | "a11yTextLarge" | "a11yTextHuge" }[] = [
  { wartosc: "zwykly", klucz: "a11yTextNormal" },
  { wartosc: "duzy", klucz: "a11yTextLarge" },
  { wartosc: "bardzo-duzy", klucz: "a11yTextHuge" },
];

export function PanelDostepnosci({ locale }: { locale: Locale }) {
  const [otwarty, setOtwarty] = useState(false);
  const opakowanie = useRef<HTMLDivElement>(null);
  const sterowanie = useDostepnosc();

  // Escape zamyka panel, kliknięcie poza nim też — tego oczekuje się po każdym
  // elemencie, który przykrywa część strony.
  useEffect(() => {
    if (!otwarty) {
      return;
    }
    const naKlawisz = (zdarzenie: KeyboardEvent) => {
      if (zdarzenie.key === "Escape") {
        setOtwarty(false);
      }
    };
    const naKlikniecie = (zdarzenie: MouseEvent) => {
      if (!opakowanie.current?.contains(zdarzenie.target as Node)) {
        setOtwarty(false);
      }
    };
    document.addEventListener("keydown", naKlawisz);
    document.addEventListener("mousedown", naKlikniecie);
    return () => {
      document.removeEventListener("keydown", naKlawisz);
      document.removeEventListener("mousedown", naKlikniecie);
    };
  }, [otwarty]);

  return (
    <div ref={opakowanie} className="fixed bottom-5 right-5 z-50 print:hidden">
      {otwarty ? <Zawartosc locale={locale} sterowanie={sterowanie} /> : null}

      <button
        type="button"
        onClick={() => setOtwarty((stan) => !stan)}
        aria-expanded={otwarty}
        aria-label={UI.a11yOpen[locale]}
        className="ml-auto flex size-12 items-center justify-center rounded-full bg-accent text-white shadow-float transition-colors duration-200 ease-apios hover:bg-accent-2"
      >
        {otwarty ? (
          <X aria-hidden="true" size={20} />
        ) : (
          <Accessibility aria-hidden="true" size={22} />
        )}
      </button>
    </div>
  );
}

interface ZawartoscProps {
  locale: Locale;
  sterowanie: ReturnType<typeof useDostepnosc>;
}

function Zawartosc({ locale, sterowanie }: ZawartoscProps) {
  const { ustawienia } = sterowanie;

  return (
    <div
      role="dialog"
      aria-label={UI.a11yTitle[locale]}
      className="mb-3 w-[min(88vw,320px)] rounded-xl border border-line bg-card p-5 shadow-float"
    >
      <p className="font-display text-[16px] font-semibold text-ink">{UI.a11yTitle[locale]}</p>

      <fieldset className="mt-5">
        <legend className="text-[13px] font-medium text-ink">{UI.a11yTextSize[locale]}</legend>
        <div className="mt-2.5 flex gap-2">
          {ROZMIARY.map(({ wartosc, klucz }) => (
            <button
              key={wartosc}
              type="button"
              onClick={() => sterowanie.ustawTekst(wartosc)}
              aria-pressed={ustawienia.tekst === wartosc}
              className={cn(
                "flex-1 rounded-md px-2 py-2 text-[13px] transition-colors duration-200 ease-apios",
                ustawienia.tekst === wartosc
                  ? "bg-accent font-medium text-white"
                  : "bg-sunken text-ink-2 hover:bg-tint",
              )}
            >
              {UI[klucz][locale]}
            </button>
          ))}
        </div>
      </fieldset>

      <Przelacznik
        etykieta={UI.a11yContrast[locale]}
        opis={UI.a11yContrastHint[locale]}
        wlaczony={ustawienia.kontrast}
        onZmiana={sterowanie.przelaczKontrast}
      />

      <Przelacznik
        etykieta={UI.a11yUnderline[locale]}
        opis={UI.a11yUnderlineHint[locale]}
        wlaczony={ustawienia.podkreslenia}
        onZmiana={sterowanie.przelaczPodkreslenia}
      />

      <button
        type="button"
        onClick={sterowanie.przywrocDomyslne}
        className="mt-5 text-[13px] text-accent underline underline-offset-2 hover:text-accent-2"
      >
        {UI.a11yReset[locale]}
      </button>
    </div>
  );
}

interface PrzelacznikProps {
  etykieta: string;
  opis: string;
  wlaczony: boolean;
  onZmiana: () => void;
}

/** Przełącznik dwustanowy z opisem — stan czytany też przez czytnik ekranu. */
function Przelacznik({ etykieta, opis, wlaczony, onZmiana }: PrzelacznikProps) {
  return (
    <button
      type="button"
      onClick={onZmiana}
      role="switch"
      aria-checked={wlaczony}
      className="mt-4 flex w-full items-start gap-3 rounded-md p-2 text-left transition-colors duration-200 ease-apios hover:bg-sunken"
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-xs border",
          wlaczony ? "border-accent bg-accent text-white" : "border-line-2 bg-card",
        )}
      >
        {wlaczony ? <Check size={13} strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-medium text-ink">{etykieta}</span>
        <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-3">{opis}</span>
      </span>
    </button>
  );
}
