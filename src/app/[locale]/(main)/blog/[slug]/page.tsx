import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { HeroBg } from "@/components/HeroBg";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { POSTS, getPost } from "@/content/blog";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => POSTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getPost(slug);
  if (!p) {return {};}
  const path = `/blog/${slug}`;
  return {
    title: `${p.title[locale]} | APIOS`,
    description: p.excerpt[locale],
    alternates: { canonical: locale === "pl" ? path : `/en${path}` },
    openGraph: { title: p.title[locale], description: p.excerpt[locale], type: "article", publishedTime: p.date },
  };
}

function fmtDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "pl" ? "pl-PL" : "en-GB", { dateStyle: "long" }).format(new Date(iso));
}

export default async function PostPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getPost(slug);
  if (!p) {notFound();}
  const t = ui(locale);

  return (
    <>
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <HeroBg slug={p.image} alt={p.title[locale]} priority sizes="100vw" />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <Container className="relative py-[clamp(56px,7vw,96px)]">
          <Link
            href="/blog"
            className="mb-9 inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors duration-200 ease-apios hover:text-white"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            {t("backToBlog")}
          </Link>

          <div className="max-w-3xl">
            <p className="flex flex-wrap items-center gap-3">
              <span className="rounded-xs border border-white/30 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/90">
                {p.category[locale]}
              </span>
              <time dateTime={p.date} className="font-mono text-[11px] text-white/75">
                {fmtDate(p.date, locale)}
              </time>
            </p>

            <h1 className="mt-6 text-[clamp(30px,4vw,54px)]">{p.title[locale]}</h1>
          </div>
        </Container>
      </section>

      <Section>
        {/* `max-w-[68ch]` zamiast szerokości w pikselach: długość wiersza mierzy
            się liczbą znaków, bo to ona decyduje o wygodzie czytania. */}
        <article className="mx-auto max-w-[68ch]">
          <p className="text-[clamp(16px,1.4vw,19px)] font-medium text-ink">{p.excerpt[locale]}</p>

          <div className="mt-8 space-y-5">
            {p.body.map((akapit) => (
              <p key={akapit.pl} className="text-[16px] text-ink-2">
                {akapit[locale]}
              </p>
            ))}
          </div>
        </article>
      </Section>

      <CtaSection locale={locale} />
    </>
  );
}
