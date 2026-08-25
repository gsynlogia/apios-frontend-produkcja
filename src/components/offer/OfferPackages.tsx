import { ArrowDown, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale, OfferPackage } from "@/content/types";
import { UI } from "@/content/ui";
import { cn } from "@/lib/utils";

export interface OfferPackagesProps {
  packages: readonly OfferPackage[];
  locale: Locale;
}

const HEADING_ID = "pakiety-naglowek";

/** Kotwica sekcji z formularzem — przyciski pakietów prowadzą właśnie tam. */
const KOTWICA_FORMULARZA = "#zapytanie";

interface PackageCardProps {
  pakiet: OfferPackage;
  locale: Locale;
}

/**
 * Pojedynczy pakiet: nazwa, zakres i zapytanie o wycenę.
 *
 * 🔴 ŚWIADOMIE BEZ CENY (decyzja Szymona 2026-08-25). Serwis nie przyjmuje
 * zamówień, a kwota zależy od zakresu ustalanego w rozmowie — podana na stronie
 * byłaby albo nieprawdziwa, albo wyglądałaby na zobowiązanie. Pakiet mówi więc,
 * CO obejmuje, a o ile kosztuje, rozmawiamy osobno.
 */
function PackageCard({ pakiet, locale }: PackageCardProps) {
  return (
    <li
      className={cn(
        "apios-rise relative flex flex-col rounded-lg border bg-card p-7 shadow-card",
        pakiet.highlight ? "border-accent" : "border-line",
      )}
    >
      {pakiet.highlight ? (
        <span className="absolute -top-3 left-7 rounded-xs bg-accent px-3 py-1 text-[11px] font-medium text-white">
          {UI.popular[locale]}
        </span>
      ) : null}

      <h3 className="text-[19px]">{pakiet.name[locale]}</h3>

      <ul className="mt-6 grow space-y-2.5">
        {pakiet.features.map((pozycja) => (
          <li key={pozycja.pl} className="flex items-start gap-2.5 text-[14px] text-ink-2">
            <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent" />
            {pozycja[locale]}
          </li>
        ))}
      </ul>

      <a
        href={KOTWICA_FORMULARZA}
        className={cn(
          "mt-7 inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[14px] font-medium transition-colors duration-200 ease-apios",
          pakiet.highlight
            ? "bg-accent text-white hover:bg-accent-2"
            : "border border-line-2 text-ink hover:border-ink",
        )}
      >
        <ArrowDown aria-hidden="true" size={15} />
        {UI.askForQuote[locale]}
      </a>
    </li>
  );
}

/** „Pakiety i wycena" — warianty współpracy, każdy prowadzi do zapytania mailowego. */
export function OfferPackages({ packages, locale }: OfferPackagesProps) {
  return (
    <Section id="pakiety" surface="card" bordered ariaLabelledBy={HEADING_ID} className="scroll-mt-24">
      <SectionHeading id={HEADING_ID} title={UI.packages[locale]} lead={UI.pricingNote[locale]} />

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {packages.map((pakiet) => (
          <PackageCard key={pakiet.name.pl} pakiet={pakiet} locale={locale} />
        ))}
      </ul>

      <p className="mt-10 text-[14.5px] text-ink-2">{UI.pricingFormNote[locale]}</p>

    </Section>
  );
}
