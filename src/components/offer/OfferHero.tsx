import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { HeroBg } from "@/components/HeroBg";
import { Container } from "@/components/ui/Container";
import type { Locale, Offer } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";

export interface OfferHeroProps {
  offer: Offer;
  locale: Locale;
}

/**
 * Sekcja otwierająca podstronę oferty: zdjęcie obszaru jako tło, nazwa, hasło
 * i lista odbiorców.
 *
 * Przyciemnienie tła jest jednolite, a nie gradientowe — gradient dawał
 * miejsca, w których biały tekst tracił kontrast, zależnie od tego, co akurat
 * było na zdjęciu pod spodem.
 *
 * Powłoka ma kolor granatu marki, nie czerni. Czerń wypłukiwała ze zdjęcia
 * barwę i zostawiała szarą plamę — pas przestawał należeć do tej samej strony
 * co reszta serwisu. Gęstość 85 % trzyma biały tekst powyżej 10:1 nawet nad
 * najjaśniejszym miejscem fotografii.
 */
export function OfferHero({ offer, locale }: OfferHeroProps) {
  return (
    <section className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <HeroBg slug={offer.slug} alt={offer.title[locale]} priority sizes="100vw" />
        <div className="absolute inset-0 bg-deep/85" />
      </div>

      <Container className="relative py-[clamp(56px,7vw,96px)]">
        <Link
          href="/oferta"
          className="mb-9 inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors duration-200 ease-apios hover:text-white"
        >
          <ArrowLeft aria-hidden="true" size={15} />
          {UI.backToOffer[locale]}
        </Link>

        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
            <span className="text-accent-soft">{offer.number}</span>
            <span aria-hidden="true"> — </span>
            {UI.servicesKicker[locale]}
          </p>

          <h1 className="mt-6 text-[clamp(32px,4.4vw,60px)]">{offer.title[locale]}</h1>

          <p className="mt-5 max-w-2xl text-[clamp(15.5px,1.2vw,19px)] text-white/90">
            {offer.tagline[locale]}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-200 ease-apios hover:bg-accent-2"
            >
              {UI.getQuote[locale]}
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <a
              href="#pakiety"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/35 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 ease-apios hover:bg-white/10"
            >
              {UI.packages[locale]}
            </a>
          </div>

          <div className="mt-10 border-t border-white/20 pt-7">
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/75">
              {UI.forWhom[locale]}
            </h2>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {offer.forWhom.map((odbiorca) => (
                <li key={odbiorca.pl} className="flex items-start gap-2.5 text-sm text-white/90">
                  <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-soft" />
                  {odbiorca[locale]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
