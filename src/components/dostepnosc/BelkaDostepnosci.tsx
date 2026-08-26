"use client";

import { Accessibility, Check, Contrast, Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { cn } from "@/lib/utils";
import {
  useDostepnosc,
  type SterowanieDostepnoscia,
  type WariantKontrastu,
} from "./useDostepnosc";

/**
 * Wąski pas nad nawigacją z narzędziami dostępności.
 *
 * Powód umiejscowienia: powiększanie tekstu i kontrast mają być dostępne
 * OD RAZU, a nie po odnalezieniu i kliknięciu ikony. Schowane pod przyciskiem
 * są dla osoby słabowidzącej praktycznie nieosiągalne — żeby je znaleźć,
 * musiałaby najpierw przeczytać stronę, której nie widzi. Dlatego trzy
 * najważniejsze narzędzia stoją na wierzchu, a pod ikoną została reszta.
 *
 * Pas jest częścią strony, nie elementem pływającym: nie przykrywa treści
 * i przewija się razem z nią.
 */
export function BelkaDostepnosci({ locale }: { locale: Locale }) {
  const [otwarty, setOtwarty] = useState(false);
  const opakowanie = useRef<HTMLDivElement>(null);
  const sterowanie = useDostepnosc();
  const { ustawienia } = sterowanie;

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
    <div className="border-b border-line bg-sunken print:hidden">
      <Container>
        <div
          ref={opakowanie}
          aria-label={UI.a11yBarLabel[locale]}
          role="toolbar"
          className="relative flex items-center justify-end gap-1 py-1.5"
        >
          <NarzedzieBelki
            etykieta={UI.a11ySmaller[locale]}
            onClick={() => sterowanie.zmienTekst(-1)}
            wylaczone={ustawienia.tekst === "zwykly"}
          >
            <Minus aria-hidden="true" size={14} />
            <span aria-hidden="true" className="text-[12px] font-medium">A</span>
          </NarzedzieBelki>

          <NarzedzieBelki
            etykieta={UI.a11yBigger[locale]}
            onClick={() => sterowanie.zmienTekst(1)}
            wylaczone={ustawienia.tekst === "bardzo-duzy"}
          >
            <Plus aria-hidden="true" size={14} />
            <span aria-hidden="true" className="text-[14px] font-semibold">A</span>
          </NarzedzieBelki>

          <NarzedzieBelki
            etykieta={UI.a11yYellowShort[locale]}
            onClick={sterowanie.przelaczZolty}
            wcisniete={ustawienia.kontrast === "zolty"}
          >
            <Contrast aria-hidden="true" size={15} />
            <span className="hidden text-[12px] sm:inline">{UI.a11yContrast[locale]}</span>
          </NarzedzieBelki>

          {/* Ikona w pełnym kółku — to międzynarodowy znak dostępności i musi
              być rozpoznawalny na pierwszy rzut oka, a nie dopiero po wpatrzeniu
              się w pasek. Kółko w kolorze akcentu odcina ją od reszty narzędzi. */}
          <button
            type="button"
            onClick={() => setOtwarty((stan) => !stan)}
            title={UI.a11yMore[locale]}
            aria-label={UI.a11yMore[locale]}
            aria-expanded={otwarty}
            className={cn(
              "ml-1 inline-flex size-8 items-center justify-center rounded-full transition-colors duration-200 ease-apios",
              otwarty ? "bg-accent-2 text-page" : "bg-accent text-page hover:bg-accent-2",
            )}
          >
            <Accessibility aria-hidden="true" size={18} strokeWidth={2} />
          </button>

          {otwarty ? <PanelUstawien locale={locale} sterowanie={sterowanie} /> : null}
        </div>
      </Container>
    </div>
  );
}

interface NarzedzieProps {
  etykieta: string;
  onClick: () => void;
  children: React.ReactNode;
  wcisniete?: boolean;
  wylaczone?: boolean;
  rozwinieteMenu?: boolean;
}

/** Przycisk narzędzia w pasie — ikona z etykietą czytaną przez czytnik ekranu. */
function NarzedzieBelki({
  etykieta,
  onClick,
  children,
  wcisniete,
  wylaczone = false,
  rozwinieteMenu,
}: NarzedzieProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={wylaczone}
      title={etykieta}
      aria-label={etykieta}
      aria-pressed={wcisniete}
      aria-expanded={rozwinieteMenu}
      className={cn(
        "inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-ink-2 transition-colors duration-200 ease-apios",
        "hover:bg-tint hover:text-accent-2 disabled:cursor-not-allowed disabled:opacity-40",
        wcisniete === true && "bg-accent text-page hover:bg-accent-2 hover:text-page",
      )}
    >
      {children}
    </button>
  );
}

const WARIANTY: readonly {
  wartosc: WariantKontrastu;
  klucz: "a11yContrastNormal" | "a11yContrastHigh" | "a11yContrastYellow" | "a11yContrastSystem";
}[] = [
  { wartosc: "zwykly", klucz: "a11yContrastNormal" },
  { wartosc: "wysoki", klucz: "a11yContrastHigh" },
  { wartosc: "zolty", klucz: "a11yContrastYellow" },
  { wartosc: "systemowy", klucz: "a11yContrastSystem" },
];

/** Rozwijany panel z pełnym zestawem ustawień. */
function PanelUstawien({
  locale,
  sterowanie,
}: {
  locale: Locale;
  sterowanie: SterowanieDostepnoscia;
}) {
  const { ustawienia } = sterowanie;

  return (
    <div
      role="dialog"
      aria-label={UI.a11yTitle[locale]}
      className="absolute right-0 top-full z-50 mt-2 w-[min(90vw,340px)] rounded-lg border border-line bg-card p-5 text-left shadow-float"
    >
      <p className="font-display text-[16px] font-semibold text-ink">{UI.a11yTitle[locale]}</p>

      <fieldset className="mt-5">
        <legend className="text-[13px] font-medium text-ink">{UI.a11yContrast[locale]}</legend>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {WARIANTY.map(({ wartosc, klucz }) => (
            <button
              key={wartosc}
              type="button"
              onClick={() => sterowanie.ustawKontrast(wartosc)}
              aria-pressed={ustawienia.kontrast === wartosc}
              className={cn(
                "rounded-md px-3 py-2 text-[13px] transition-colors duration-200 ease-apios",
                ustawienia.kontrast === wartosc
                  ? "bg-accent font-medium text-page"
                  : "bg-sunken text-ink-2 hover:bg-tint",
              )}
            >
              {UI[klucz][locale]}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-[12px] leading-relaxed text-ink-3">
          {UI.a11yContrastHint[locale]}
        </p>
      </fieldset>

      <button
        type="button"
        onClick={sterowanie.przelaczPodkreslenia}
        role="switch"
        aria-checked={ustawienia.podkreslenia}
        className="mt-5 flex w-full items-start gap-3 rounded-md p-2 text-left transition-colors duration-200 ease-apios hover:bg-sunken"
      >
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-xs border",
            ustawienia.podkreslenia ? "border-accent bg-accent text-white" : "border-line-2 bg-card",
          )}
        >
          {ustawienia.podkreslenia ? <Check size={13} strokeWidth={3} /> : null}
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-medium text-ink">
            {UI.a11yUnderline[locale]}
          </span>
          <span className="mt-0.5 block text-[12px] leading-relaxed text-ink-3">
            {UI.a11yUnderlineHint[locale]}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={sterowanie.przywrocDomyslne}
        className="mt-4 text-[13px] text-accent underline underline-offset-2 hover:text-accent-2"
      >
        {UI.a11yReset[locale]}
      </button>
    </div>
  );
}
