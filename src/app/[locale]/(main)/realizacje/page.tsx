import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { PageHero } from "@/components/PageHero";
import { cardClass } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { CASE_STUDIES } from "@/content/realizacje";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Realizacje — case studies | APIOS" : "Case studies | APIOS",
    description: pl
      ? "Przykładowe wdrożenia APIOS: SEO, strony, automatyzacje AI, cyberbezpieczeństwo — z mierzalnymi efektami."
      : "Sample APIOS projects: SEO, websites, AI automation, cybersecurity — with measurable results.",
    alternates: { canonical: pl ? "/realizacje" : "/en/realizacje" },
  };
}

export default async function RealizacjePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero
        eyebrow={UI.realizacjeKicker[locale]}
        title={UI.realizacjeTitle[locale]}
        lead={UI.realizacjeLead[locale]}
      />

      <Section ariaLabel={UI.realizacjeTitle[locale]}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((realizacja, index) => (
            <li key={realizacja.slug} className="apios-rise">
              <Link
                href={`/realizacje/${realizacja.slug}`}
                prefetch={false}
                className={cardClass({
                  interactive: true,
                  className: "group flex h-full flex-col overflow-hidden",
                })}
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-deep">
                  <HeroBg
                    slug={realizacja.image}
                    alt={realizacja.title[locale]}
                    /* Pierwsza karta bywa największym elementem pierwszego ekranu.
                       Zostawiona na leniwym ładowaniu jest odkrywana dopiero po
                       ułożeniu strony, co opóźnia wskaźnik LCP o ponad sekundę. */
                    priority={index === 0}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, calc(100vw - 40px)"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"
                  />
                  <span className="absolute left-4 top-4 z-10 rounded-xs bg-black/55 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white">
                    {realizacja.sector[locale]}
                  </span>
                </span>

                <span className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">
                    {realizacja.client}
                  </span>
                  <span className="mt-3 flex-1 font-display text-[18px] font-semibold text-ink">
                    {realizacja.title[locale]}
                  </span>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent">
                    {UI.seeOffer[locale]}
                    <ArrowRight
                      aria-hidden="true"
                      size={15}
                      className="transition-transform duration-200 ease-apios group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaSection locale={locale} />
    </>
  );
}
