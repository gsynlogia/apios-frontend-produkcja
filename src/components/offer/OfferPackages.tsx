import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale, OfferPackage } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface OfferPackagesProps {
  packages: readonly OfferPackage[];
  locale: Locale;
}

const HEADING_ID = "pakiety-naglowek";

interface PackageCardProps {
  pakiet: OfferPackage;
  locale: Locale;
}

/** Pojedynczy pakiet: nazwa, cena wywoławcza, zakres i wezwanie do kontaktu. */
function PackageCard({ pakiet, locale }: PackageCardProps) {
  return (
    <li
      className={cn(
        "apios-rise relative flex flex-col rounded-lg border bg-card p-7",
        pakiet.highlight ? "border-accent" : "border-line",
      )}
    >
      {pakiet.highlight ? (
        <span className="absolute -top-3 left-7 rounded-xs bg-accent px-3 py-1 text-[11px] font-medium text-white">
          {UI.popular[locale]}
        </span>
      ) : null}

      <h3 className="text-[19px]">{pakiet.name[locale]}</h3>

      <p className="mt-4 flex items-baseline gap-1.5">
        <span className="text-[12px] text-ink-3">{UI.from[locale]}</span>
        <span className="font-display text-[32px] font-semibold tabular-nums text-ink">
          {pakiet.priceFrom}
        </span>
      </p>
      <p className="mt-1 font-mono text-[11px] text-ink-3">
        {UI.pln[locale]} {pakiet.period[locale]}
      </p>

      <ul className="mt-6 grow space-y-2.5">
        {pakiet.features.map((pozycja) => (
          <li key={pozycja.pl} className="flex items-start gap-2.5 text-[14px] text-ink-2">
            <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent" />
            {pozycja[locale]}
          </li>
        ))}
      </ul>

      <Link
        href="/kontakt"
        className={cn(
          "mt-7 inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[14px] font-medium transition-colors duration-200 ease-apios",
          pakiet.highlight
            ? "bg-accent text-white hover:bg-accent-2"
            : "border border-line-2 text-ink hover:border-ink",
        )}
      >
        {UI.choose[locale]}
        <ArrowRight aria-hidden="true" size={15} />
      </Link>
    </li>
  );
}

/** „Pakiety i wycena" — trzy warianty współpracy, jeden wyróżniony akcentem. */
export function OfferPackages({ packages, locale }: OfferPackagesProps) {
  return (
    <Section id="pakiety" surface="card" bordered ariaLabelledBy={HEADING_ID} className="scroll-mt-24">
      <SectionHeading id={HEADING_ID} title={UI.packages[locale]} />

      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {packages.map((pakiet) => (
          <PackageCard key={pakiet.name.pl} pakiet={pakiet} locale={locale} />
        ))}
      </ul>
    </Section>
  );
}
