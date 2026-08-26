import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroSlideContent } from "@/components/HeroSlideContent";
import { HeroSlider } from "@/components/HeroSlider";
import { OffersGrid } from "@/components/home/OffersGrid";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { StatsBar } from "@/components/home/StatsBar";
import { WhyUs } from "@/components/home/WhyUs";
import { PasZPostacia } from "@/components/PasZPostacia";
import { Technologies } from "@/components/Technologies";
import { Testimonials } from "@/components/Testimonials";
import { TrustedBy } from "@/components/TrustedBy";
import { Showcase } from "@/components/ui/Showcase";
import { HERO_SLIDES, HERO_START, PROCESS, STATS, WHY_US } from "@/content/home";
import { OFFERS } from "@/content/offers";
import { SITE } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { OfferRepository } from "@/domain/offers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl
      ? "APIOS — SEO, strony internetowe, automatyzacje AI i cyberbezpieczeństwo"
      : "APIOS — SEO, websites, AI automation and cybersecurity",
    description: SITE.tagline[locale],
    alternates: { canonical: pl ? "/" : "/en" },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const offers = new OfferRepository(OFFERS);
  const featured = offers.featured(locale);

  // Zakładki to jedyne dane sekcji otwierającej, które muszą trafić do
  // przeglądarki. Treść slajdów renderuje się na serwerze i wchodzi jako dzieci.
  // Nieznany identyfikator w HERO_START da -1 — wtedy otwieramy pierwszy slajd.
  const poczatkowySlajd = Math.max(
    0,
    HERO_SLIDES.findIndex((slide) => slide.id === HERO_START),
  );

  const heroTabs = HERO_SLIDES.map((slide) => ({
    id: slide.id,
    label: slide.label[locale],
  }));

  return (
    <>
      <HeroSlider tabs={heroTabs} label={UI.servicesKicker[locale]} poczatkowy={poczatkowySlajd}>
        {HERO_SLIDES.map((slide) => (
          <HeroSlideContent key={slide.id} slide={slide} locale={locale} />
        ))}
      </HeroSlider>
      <StatsBar stats={STATS} locale={locale} />
      <TrustedBy locale={locale} />
      {featured ? <OffersGrid featured={featured} rest={offers.rest(locale)} locale={locale} /> : null}
      <Showcase
        eyebrow={UI.showcaseKicker[locale]}
        title={UI.showcaseTitle[locale]}
        lead={UI.showcaseLead[locale]}
        bullets={[
          UI.showcaseBullet1[locale],
          UI.showcaseBullet2[locale],
          UI.showcaseBullet3[locale],
        ]}
        image="results"
        imageAlt={UI.showcaseAlt[locale]}
        plakietka={UI.showcaseBadge[locale]}
        luk
        action={{ href: "/oferta", label: UI.allServices[locale] }}
      />
      <WhyUs items={WHY_US} locale={locale} />
      <ProcessSteps steps={PROCESS} locale={locale} />
      <Technologies locale={locale} />
      <Testimonials locale={locale} />
      {/* Postać wskazuje ręką tekst obok — pokazuje, co zrobić dalej. */}
      <PasZPostacia
        locale={locale}
        kicker={UI.helpKicker[locale]}
        title={UI.helpTitle[locale]}
        lead={UI.helpLead[locale]}
        postac="z-teczka"
        odbij
        punkty={[
          UI.contactPersonPoint1[locale],
          UI.contactPersonPoint2[locale],
          UI.contactPersonPoint3[locale],
        ]}
        akcja={{ href: "/kontakt", label: UI.helpAction[locale] }}
      />
      <CtaSection locale={locale} />
    </>
  );
}
