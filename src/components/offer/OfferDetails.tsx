import { ChevronDown } from "lucide-react";
import { Icon } from "@/components/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale, Offer } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { odcien } from "@/lib/odcienie";
import { cn } from "@/lib/utils";
import { cardClass } from "../ui/Card";

interface SekcjaProps {
  offer: Offer;
  locale: Locale;
}

/** „Co dostajesz" — zakres prac w kafelkach z ikoną. */
export function OfferFeatures({ offer, locale }: SekcjaProps) {
  const id = "co-dostajesz";
  return (
    <Section ariaLabelledBy={id}>
      <SectionHeading id={id} eyebrow={UI.servicesKicker[locale]} title={UI.whatYouGet[locale]} />

      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {offer.features.map((element, index) => (
          <li key={element.title.pl} className={cardClass({ className: "apios-rise p-7" })}>
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-full",
                odcien(index).tlo,
              )}
            >
              <Icon name={element.icon} size={20} className="text-accent" strokeWidth={1.75} />
            </span>
            <h3 className="mt-5 text-[17px]">{element.title[locale]}</h3>
            <p className="mt-3 text-[14px] text-ink-2">{element.desc[locale]}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** „Jak to działa" — etapy w kolejności, dlatego lista uporządkowana. */
export function OfferSteps({ offer, locale }: SekcjaProps) {
  const id = "jak-to-dziala";
  return (
    <Section surface="card" rounded ariaLabelledBy={id}>
      <SectionHeading id={id} title={UI.howItWorks[locale]} />

      {/* Kroki jako miękkie kafle z numerem w kółku. Wcześniej stały tu same
          kolumny tekstu odkreślone u góry linią — czytało się to jak tabela
          harmonogramu, a to jest opowieść o tym, jak wygląda współpraca. */}
      <ol className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {offer.steps.map((krok, index) => (
          <li key={krok.title.pl} className="apios-rise h-full rounded-lg bg-sunken p-6">
            <span className="flex size-9 items-center justify-center rounded-full bg-tint font-mono text-[12px] font-medium text-accent-2">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-[16px]">{krok.title[locale]}</h3>
            <p className="mt-2 text-[14px] text-ink-2">{krok.desc[locale]}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/**
 * „Najczęstsze pytania" — rozwijane odpowiedzi na natywnym `<details>`.
 *
 * Bez kodu w przeglądarce: rozwijanie obsługuje sama przeglądarka, więc działa
 * też zanim strona się uruchomi i przy wyłączonym JavaScripcie.
 */
export function OfferFaq({ offer, locale }: SekcjaProps) {
  const id = "pytania";
  return (
    <Section ariaLabelledBy={id}>
      <div className="mx-auto max-w-3xl">
        <SectionHeading id={id} title={UI.faq[locale]} />

        <div className="mt-10 border-t border-line">
          {offer.faq.map((pozycja) => (
            <details key={pozycja.q.pl} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink">
                {pozycja.q[locale]}
                <ChevronDown
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 text-ink-3 transition-transform duration-200 ease-apios group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 text-[14.5px] text-ink-2">{pozycja.a[locale]}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export interface OfferOthersProps {
  others: readonly Offer[];
  locale: Locale;
}

/** „Cała oferta" — skrót do pozostałych obszarów, żeby nie kończyć ślepym zaułkiem. */
export function OfferOthers({ others, locale }: OfferOthersProps) {
  const id = "pozostale";
  return (
    <Section surface="card" rounded ariaLabelledBy={id}>
      <SectionHeading id={id} title={UI.allServices[locale]} />

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {others.map((oferta, index) => (
          <li key={oferta.slug} className="apios-rise">
            <Link
              href={`/oferta/${oferta.slug}`}
              prefetch={false}
              className="flex h-full items-start gap-4 rounded-lg border border-line bg-sunken p-6 transition-colors duration-200 ease-apios hover:border-ink"
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full",
                  odcien(index).tlo,
                )}
              >
                <Icon
                  name={oferta.icon}
                  size={20}
                  className={odcien(index).ikona}
                  strokeWidth={1.75}
                />
              </span>
              <span>
                <span className="block text-[16px] text-ink">{oferta.title[locale]}</span>
                <span className="mt-1 block text-[13.5px] text-ink-2">
                  {oferta.shortDescription[locale]}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
