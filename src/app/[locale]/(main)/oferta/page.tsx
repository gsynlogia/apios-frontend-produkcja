import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { cardClass } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { OFFERS } from "@/content/offers";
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
    title: pl ? "Oferta — usługi APIOS" : "Services — APIOS",
    description: pl
      ? "SEO, strony internetowe, katalogi firm, automatyzacje AI, agenci AI z n8n, cyberbezpieczeństwo i narzędzia marketingowe. Poznaj pełną ofertę APIOS."
      : "SEO, websites, business listings, AI automation, n8n AI agents, cybersecurity and marketing tools. Explore the full APIOS offer.",
    alternates: { canonical: pl ? "/oferta" : "/en/oferta" },
  };
}

export default async function OfertaPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero
        eyebrow={UI.servicesKicker[locale]}
        title={UI.servicesTitle[locale]}
        lead={UI.servicesLead[locale]}
      />

      <Section ariaLabel={UI.allServices[locale]}>
        <ul className="space-y-4">
          {OFFERS.map((offer, index) => (
            <li key={offer.slug} className="apios-rise">
              <Link
                href={`/oferta/${offer.slug}`}
                prefetch={false}
                className={cardClass({
                  interactive: true,
                  className: "group grid items-stretch overflow-hidden md:grid-cols-12",
                })}
              >
                {/* Fotografia zamiast ikony w ramce. Wiersz z samą ikoną
                    czytał się jak pozycja w cenniku — a to jest strona,
                    na której klient wybiera usługę. */}
                <span className="relative block aspect-[16/9] overflow-hidden bg-tint md:col-span-4 md:aspect-auto md:min-h-[210px]">
                  <HeroBg
                    slug={offer.slug}
                    alt=""
                    /* Pierwszy wiersz jest największym elementem pierwszego
                       ekranu — ładowany leniwie odkładał wyświetlenie strony
                       o sekundę (pomiar: LCP 2,1 s wobec 1,1 s). */
                    priority={index === 0}
                    sizes="(min-width: 768px) 420px, 100vw"
                    className="transition-transform duration-500 ease-apios group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </span>

                <span className="flex flex-col justify-center gap-4 p-6 md:col-span-8 md:flex-row md:items-center lg:p-8">
                  <span className="grow">
                    <span className="flex items-center gap-3">
                      <Icon name={offer.icon} size={18} className="text-accent" strokeWidth={1.8} />
                      <span className="font-mono text-[11px] tracking-[0.18em] text-ink-3">
                        {offer.number}
                      </span>
                    </span>

                    <span className="mt-3 block font-display text-[clamp(19px,1.7vw,24px)] font-semibold text-ink">
                      {offer.title[locale]}
                    </span>
                    <span className="mt-2 block max-w-[62ch] text-[14.5px] text-ink-2">
                      {offer.tagline[locale]}
                    </span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-medium text-accent">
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
