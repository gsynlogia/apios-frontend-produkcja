import type { HeroSlide } from "@/content/home";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { ButtonLink } from "./ui/Button";

export interface HeroSlideContentProps {
  slide: HeroSlide;
  locale: Locale;
}

/**
 * Treść pojedynczego slajdu sekcji otwierającej: nadtytuł, nagłówek, zdanie
 * i dwa przyciski. Nic więcej.
 *
 * 🔴 ŚWIADOMIE BEZ panelu z metrykami. Stał tu wcześniej i pokazywał paski
 * postępu z procentami („audyt techniczny 100 %", „link building 78 %").
 * Ocena Szymona z 2026-07-31 jest jednoznaczna: slajd ma być zdjęciem
 * z hasłem, jak w serwisie wzorcowym, a nie tablicą wskaźników. Nie przywracaj.
 *
 * Świadomie komponent SERWEROWY. Przełączanie slajdów wymaga kodu
 * w przeglądarce, ale sama treść już nie — gdyby siedziała wewnątrz
 * komponentu klientowego, do przeglądarki jechałyby teksty siedmiu slajdów
 * w dwóch językach. Tutaj zostają na serwerze, a przeglądarka dostaje HTML.
 */
export function HeroSlideContent({ slide, locale }: HeroSlideContentProps) {
  return (
    <div className="max-w-xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">
        <span className="text-accent">{slide.number}</span>
        <span aria-hidden="true"> — </span>
        {slide.label[locale]}
      </p>

      <h1 className="mt-6 text-[clamp(38px,5.2vw,72px)]">{slide.title[locale]}</h1>

      <p className="mt-6 max-w-[46ch] text-[clamp(15.5px,1.2vw,18px)] text-ink-2">
        {slide.tagline[locale]}
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/kontakt" variant="primary">
          {UI.getQuote[locale]}
        </ButtonLink>
        <ButtonLink href={slide.href} variant="secondary" prefetch={false}>
          {UI.seeOffer[locale]}
        </ButtonLink>
      </div>
    </div>
  );
}
