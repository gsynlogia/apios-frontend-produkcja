import type { HeroSlide } from "@/content/home";
import { OFFER_PANELS } from "@/content/panels";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { MetricPanel } from "@/domain/metrics";
import { MetricPanelView } from "./MetricPanelView";
import { ButtonLink } from "./ui/Button";

export interface HeroSlideContentProps {
  slide: HeroSlide;
  locale: Locale;
}

/**
 * Treść pojedynczego slajdu sekcji otwierającej.
 *
 * Świadomie komponent SERWEROWY. Przełączanie slajdów wymaga kodu
 * w przeglądarce, ale sama treść już nie — gdyby siedziała wewnątrz
 * komponentu klientowego, do przeglądarki jechałyby teksty siedmiu slajdów,
 * dane siedmiu paneli w dwóch językach i klasa modelu metryk. Tutaj wszystko
 * to zostaje na serwerze, a przeglądarka dostaje gotowy HTML.
 */
export function HeroSlideContent({ slide, locale }: HeroSlideContentProps) {
  const panel = new MetricPanel(OFFER_PANELS[slide.id]);

  return (
    <>
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">
          <span className="text-accent">{slide.number}</span>
          <span aria-hidden="true"> — </span>
          {slide.label[locale]}
        </p>

        <h1 className="mt-6 text-[clamp(38px,5.2vw,72px)]">{slide.title[locale]}</h1>

        <p className="mt-6 max-w-[52ch] text-[clamp(15.5px,1.2vw,18px)] text-ink-2">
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

      <MetricPanelView panel={panel} locale={locale} />
    </>
  );
}
