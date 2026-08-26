import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { dlugoscSkrotu, rozkladKafli, skroc } from "@/domain/layout";
import type { OfferView } from "@/domain/offers";
import { Link } from "@/i18n/navigation";
import { odcien } from "@/lib/odcienie";
import { cn } from "@/lib/utils";
import { HeroBg } from "../HeroBg";
import { Icon } from "../Icon";
import { cardClass } from "../ui/Card";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

export interface OffersGridProps {
  featured: OfferView;
  rest: readonly OfferView[];
  locale: Locale;
}

/** Ile elementów oferty pokazujemy w kaflu wyróżnionym — tyle mieści się w siatce 2×2. */
const FEATURED_ITEMS = 4;

const HEADING_ID = "oferta-naglowek";

/**
 * Siatka obszarów oferty: pierwszy obszar dostaje ciemny kafel na pełną
 * szerokość, pozostałe idą do jasnych kart.
 *
 * Rozróżnienie jest celowe — siedem równorzędnych kart nie mówi niczego
 * o tym, od czego zacząć. Wyróżnienie pierwszego ustawia kolejność czytania.
 */
export function OffersGrid({ featured, rest, locale }: OffersGridProps) {
  const szerokosci = rozkladKafli(rest.length);

  return (
    <Section ariaLabelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow={UI.servicesKicker[locale]}
        title={UI.servicesTitle[locale]}
        lead={UI.servicesLead[locale]}
      />

      {/* Kafel wyróżniony stoi na zdjęciu przykrytym granatową powłoką.
          Powłoka jest jednolita, nie gradientowa — przy gradiencie jasne
          miejsca fotografii wychodziły spod tekstu i psuły kontrast. */}
      <div className="apios-rise relative mt-14 overflow-hidden rounded-xl bg-deep text-on-deep shadow-raised">
        <HeroBg
          slug={featured.slug}
          alt=""
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="opacity-40"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-deep/78" />

        <div className="relative grid gap-10 p-8 md:p-11 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-on-deep-2">
              <span className="text-accent-soft">{featured.number}</span>
              <span aria-hidden="true"> — </span>
              {UI.servicesKicker[locale]}
            </p>

            <h3 className="mt-5 text-[clamp(24px,2.4vw,34px)] text-on-deep">{featured.title}</h3>

            <p className="mt-4 max-w-[52ch] text-[15px] text-on-deep-2">{featured.shortDescription}</p>

            <Link
              href={featured.href}
              prefetch={false}
              className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-accent-soft transition-colors duration-200 ease-apios hover:text-on-deep"
            >
              {UI.seeOffer[locale]}
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-md bg-white/15 sm:grid-cols-2">
            {featured.featureTitles(FEATURED_ITEMS).map((title, index) => (
              <li key={title} className="bg-deep-soft p-5">
                <span className="font-mono text-[10.5px] tracking-[0.18em] text-accent-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 block text-[14px] text-on-deep">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mozaika zamiast siatki równych kwadratów. Szerokości rozdziela
          `rozkladKafli`, które gwarantuje, że każdy rząd domyka się do pełnej
          szerokości — także po dodaniu kolejnego obszaru oferty. Trzy różne
          typy kafla (poziomy, ze zdjęciem u góry, sam tekst) i różne długości
          skrótu sprawiają, że wysokości nie zrównują się co do piksela. */}
      <ul className="mt-6 grid gap-5 lg:grid-cols-12">
        {rest.map((offer, index) => (
          <li
            key={offer.slug}
            className={cn("apios-rise", SZEROKOSC[szerokosci[index] ?? 4])}
          >
            <KafelOferty
              offer={offer}
              locale={locale}
              szerokosc={szerokosci[index] ?? 4}
              pozycja={index}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Klasy siatki dla szerokości zwracanych przez `rozkladKafli`. */
const SZEROKOSC: Record<number, string> = {
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};

interface KafelProps {
  offer: OfferView;
  locale: Locale;
  szerokosc: number;
  pozycja: number;
}

/**
 * Kafel obszaru oferty w jednym z trzech układów, zależnie od szerokości:
 * szeroki kładzie zdjęcie obok tekstu, średni nad tekstem, wąski rezygnuje
 * ze zdjęcia na rzecz ikony.
 *
 * Powód: gdyby każdy kafel wyglądał tak samo, sam podział na różne szerokości
 * dałby tylko rząd prostokątów o różnej długości — nadal jeden rytm.
 */
function KafelOferty({ offer, locale, szerokosc, pozycja }: KafelProps) {
  const skrot = skroc(offer.shortDescription, dlugoscSkrotu(szerokosc, pozycja));
  const poziomy = szerokosc >= 8;
  const zeZdjeciem = szerokosc >= 6;

  return (
    <Link
      href={offer.href}
      prefetch={false}
      className={cardClass({
        interactive: true,
        className: cn(
          "group flex h-full overflow-hidden",
          poziomy ? "flex-col sm:flex-row" : "flex-col",
        ),
      })}
    >
      {zeZdjeciem ? (
        <span
          className={cn(
            "relative block overflow-hidden bg-tint",
            poziomy ? "aspect-[16/9] sm:aspect-auto sm:w-[42%] sm:shrink-0" : "aspect-[16/9]",
          )}
        >
          <HeroBg
            slug={offer.slug}
            alt=""
            sizes={poziomy ? "(min-width: 1024px) 440px, 100vw" : "(min-width: 1024px) 620px, 100vw"}
            className="transition-transform duration-500 ease-apios group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
      ) : null}

      <span className="flex flex-1 flex-col p-6 sm:p-7">
        {zeZdjeciem ? (
          <span className="font-mono text-[10.5px] tracking-[0.18em] text-ink-3">
            {offer.number}
          </span>
        ) : (
          <span
            className={cn(
              "flex size-11 items-center justify-center rounded-full",
              odcien(pozycja).tlo,
            )}
          >
            <Icon
              name={offer.icon}
              size={20}
              className={odcien(pozycja).ikona}
              strokeWidth={1.75}
            />
          </span>
        )}

        <span className="mt-4 block font-display text-[clamp(17px,1.5vw,21px)] font-semibold text-ink">
          {offer.title}
        </span>
        <span className="mt-2 grow text-[14px] text-ink-2">{skrot}</span>
        <span className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-medium text-accent">
          {UI.seeOffer[locale]}
          <ArrowRight
            aria-hidden="true"
            size={14}
            className="transition-transform duration-200 ease-apios group-hover:translate-x-1"
          />
        </span>
      </span>
    </Link>
  );
}
