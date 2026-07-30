import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { PageHero } from "@/components/PageHero";
import { cardClass } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { POSTS } from "@/content/blog";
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
    title: pl ? "Blog — baza wiedzy | APIOS" : "Blog — knowledge base | APIOS",
    description: pl
      ? "Praktyczna wiedza o SEO, stronach internetowych, automatyzacji AI i cyberbezpieczeństwie."
      : "Practical knowledge on SEO, websites, AI automation and cybersecurity.",
    alternates: { canonical: pl ? "/blog" : "/en/blog" },
  };
}

/** Data wpisu w zapisie właściwym dla języka — przez `Intl`, nie ręcznie. */
function formatujDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "pl" ? "pl-PL" : "en-GB", {
    dateStyle: "long",
  }).format(new Date(iso));
}

export default async function BlogPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero
        eyebrow={UI.blogKicker[locale]}
        title={UI.blogTitle[locale]}
        lead={UI.blogLead[locale]}
      />

      <Section ariaLabel={UI.blogTitle[locale]}>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((wpis, index) => (
            <li key={wpis.slug} className="apios-rise">
              <Link
                href={`/blog/${wpis.slug}`}
                prefetch={false}
                className={cardClass({
                  interactive: true,
                  className: "group flex h-full flex-col overflow-hidden",
                })}
              >
                <span className="relative block aspect-[16/10] overflow-hidden bg-deep">
                  <HeroBg
                    slug={wpis.image}
                    alt={wpis.title[locale]}
                    /* Pierwsza karta — patrz komentarz w /realizacje. */
                    priority={index === 0}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, calc(100vw - 40px)"
                  />
                </span>

                <span className="flex flex-1 flex-col p-6">
                  <span className="flex flex-wrap items-center gap-3">
                    <span className="rounded-xs border border-line-2 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-2">
                      {wpis.category[locale]}
                    </span>
                    <time dateTime={wpis.date} className="font-mono text-[11px] text-ink-3">
                      {formatujDate(wpis.date, locale)}
                    </time>
                  </span>

                  <span className="mt-4 font-display text-[18px] font-semibold text-ink">
                    {wpis.title[locale]}
                  </span>
                  <span className="mt-3 line-clamp-3 flex-1 text-[14px] text-ink-2">
                    {wpis.excerpt[locale]}
                  </span>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent">
                    {UI.readMore[locale]}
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
