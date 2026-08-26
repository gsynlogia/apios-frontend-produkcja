import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/contact/ContactForm";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { OfferFaq, OfferFeatures, OfferOthers, OfferSteps } from "@/components/offer/OfferDetails";
import { OfferHero } from "@/components/offer/OfferHero";
import { OfferPackages } from "@/components/offer/OfferPackages";
import { PasZPostacia } from "@/components/PasZPostacia";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getOffer, OFFER_SLUGS, OFFERS } from "@/content/offers";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { routing } from "@/i18n/routing";

/** Ile innych obszarów pokazujemy na dole strony. */
const POWIAZANE = 3;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => OFFER_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const offer = getOffer(slug);
  if (!offer) {
    return {};
  }
  const path = `/oferta/${slug}`;
  return {
    title: offer.metaTitle[locale],
    description: offer.metaDesc[locale],
    alternates: { canonical: locale === "pl" ? path : `/en${path}` },
    openGraph: { title: offer.metaTitle[locale], description: offer.metaDesc[locale], type: "article" },
  };
}

export default async function OfferDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const offer = getOffer(slug);
  if (!offer) {
    notFound();
  }

  const others = OFFERS.filter((pozycja) => pozycja.slug !== slug).slice(0, POWIAZANE);

  return (
    <>
      <OfferHero offer={offer} locale={locale} />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <p className="text-[clamp(16px,1.4vw,20px)] text-ink-2">{offer.intro[locale]}</p>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-deep">
            <HeroBg
              slug={offer.slug}
              alt={offer.title[locale]}
              sizes="(min-width: 1024px) 560px, 100vw"
            />
          </div>
        </div>
      </Section>

      <OfferFeatures offer={offer} locale={locale} />
      <OfferSteps offer={offer} locale={locale} />
      <OfferPackages packages={offer.packages} locale={locale} />
      {/* Postać przy pakietach: zamiast suchego zdania „napisz do nas" ktoś
          realnie zaprasza do rozmowy o zakresie. */}
      <PasZPostacia
        locale={locale}
        kicker={UI.packagesPersonKicker[locale]}
        title={UI.packagesPersonTitle[locale]}
        lead={UI.packagesPersonLead[locale]}
        postac="rece-w-kieszeniach"
        punkty={[
          UI.contactPersonPoint1[locale],
          UI.contactPersonPoint3[locale],
        ]}
        tlo="sunken"
      />

      {/* Formularz z tematem ustalonym z góry — na podstronie usługi wiadomo,
          czego dotyczy pytanie, więc nie każemy nikomu tego wpisywać. */}
      <Section id="zapytanie" ariaLabelledBy="zapytanie-naglowek" className="scroll-mt-24">
        <div className="mx-auto min-w-0 max-w-[820px] rounded-xl border border-line bg-card p-6 shadow-card sm:p-10 lg:p-12">
          <SectionHeading
            id="zapytanie-naglowek"
            title={UI.formHeading[locale]}
            lead={UI.formLead[locale]}
          />
          <div className="mt-10">
            <ContactForm locale={locale} temat={offer.title[locale]} />
          </div>
        </div>
      </Section>

      <OfferFaq offer={offer} locale={locale} />
      <OfferOthers others={others} locale={locale} />

      <CtaSection locale={locale} />
    </>
  );
}
