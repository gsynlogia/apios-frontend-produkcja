import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { OFFERS } from "@/content/offers";
import { FOOTER_LEGAL } from "@/content/site";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Mapa strony — APIOS" : "Sitemap — APIOS",
    alternates: { canonical: pl ? "/mapa-strony" : "/en/mapa-strony" },
  };
}

export default async function SitemapPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pl = locale === "pl";

  const groups = [
    {
      title: pl ? "Główne" : "Main",
      links: [
        { href: "/", label: pl ? "Strona główna" : "Home" },
        { href: "/oferta", label: pl ? "Oferta" : "Services" },
        { href: "/o-nas", label: pl ? "O nas" : "About" },
        { href: "/kontakt", label: pl ? "Kontakt" : "Contact" },
      ],
    },
    {
      title: pl ? "Oferta" : "Services",
      links: OFFERS.map((o) => ({ href: `/oferta/${o.slug}`, label: o.title[locale] })),
    },
    {
      title: pl ? "Informacje prawne" : "Legal",
      links: FOOTER_LEGAL.map((l) => ({ href: l.href, label: l.label[locale] })),
    },
  ];

  return (
    <>
      <PageHero title={pl ? "Mapa strony" : "Sitemap"} />

      <Section>
        <div className="grid gap-10 sm:grid-cols-3">
          {groups.map((grupa) => (
            <nav key={grupa.title} aria-label={grupa.title}>
              <h2 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3">
                {grupa.title}
              </h2>
              <ul className="mt-5 space-y-2.5">
                {grupa.links.map((odnosnik) => (
                  <li key={odnosnik.href}>
                    <Link
                      href={odnosnik.href}
                      prefetch={false}
                      className="text-[14px] text-ink-2 transition-colors duration-200 ease-apios hover:text-accent"
                    >
                      {odnosnik.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </Section>
    </>
  );
}
