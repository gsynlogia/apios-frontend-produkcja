import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CASE_STUDIES, getCaseStudy } from "@/content/realizacje";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => CASE_STUDIES.map((c) => ({ locale, slug: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) {return {};}
  const path = `/realizacje/${slug}`;
  return {
    title: `${c.title[locale]} | APIOS`,
    description: c.challenge[locale],
    alternates: { canonical: locale === "pl" ? path : `/en${path}` },
    openGraph: { title: c.title[locale], description: c.challenge[locale], type: "article" },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const c = getCaseStudy(slug);
  if (!c) {notFound();}
  const t = ui(locale);

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <HeroBg slug={c.image} alt={c.title[locale]} priority sizes="100vw" />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <Container className="relative py-[clamp(56px,7vw,96px)]">
          <Link
            href="/realizacje"
            className="mb-9 inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors duration-200 ease-apios hover:text-white"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            {t("backToCases")}
          </Link>

          <div className="max-w-4xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
              {c.client}
              <span aria-hidden="true"> · </span>
              {c.sector[locale]}
            </p>

            <h1 className="mt-6 text-[clamp(32px,4.4vw,60px)]">{c.title[locale]}</h1>

            <ul className="mt-8 flex flex-wrap gap-2">
              {c.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-xs border border-white/30 px-2.5 py-1 font-mono text-[11px] text-white/90"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Section>
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3">
              {t("caseChallenge")}
            </h2>
            <p className="mt-4 text-[clamp(15.5px,1.2vw,18px)] text-ink-2">{c.challenge[locale]}</p>
          </section>
          <section>
            <h2 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3">
              {t("caseSolution")}
            </h2>
            <p className="mt-4 text-[clamp(15.5px,1.2vw,18px)] text-ink-2">{c.solution[locale]}</p>
          </section>
        </div>
      </Section>

      <Section surface="card" bordered ariaLabelledBy="efekty">
        <div className="mx-auto max-w-4xl">
          <SectionHeading id="efekty" title={t("caseResults")} />

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {c.results.map((efekt) => (
              <li
                key={efekt.pl}
                className="apios-rise flex items-start gap-3 rounded-lg border border-line bg-sunken p-6"
              >
                <Check aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-accent" />
                <span className="text-[14px] text-ink-2">{efekt[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaSection locale={locale} />
    </>
  );
}
