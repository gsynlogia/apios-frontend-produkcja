import { Target, Eye, ShieldCheck, Zap } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { CtaSection } from "@/components/CtaSection";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { cardClass } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OFFERS } from "@/content/offers";
import { SITE } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "O nas — APIOS" : "About — APIOS",
    description: pl
      ? "APIOS łączy SEO, dane i automatyzację AI w mierzalny wzrost firm. Poznaj nasze podejście."
      : "APIOS combines SEO, data and AI automation into measurable business growth. Meet our approach.",
    alternates: { canonical: pl ? "/o-nas" : "/en/o-nas" },
  };
}

const COPY = {
  kicker: { pl: "O nas", en: "About us" },
  title: {
    pl: "Technologia, która realnie zwiększa sprzedaż",
    en: "Technology that actually grows sales",
  },
  lead: {
    pl: "APIOS to zespół specjalistów SEO, web developmentu, AI i cyberbezpieczeństwa. Łączymy widoczność w wyszukiwarkach, szybkie strony i aplikacje, obecność w katalogach firm, automatyzację procesów i ochronę danych w jeden, mierzalny system wzrostu — dla firm i agencji.",
    en: "APIOS is a team of SEO, web development, AI and cybersecurity specialists. We combine search visibility, fast websites and apps, business-directory presence, process automation and data protection into one measurable growth system — for companies and agencies.",
  },
  story: {
    pl: "Wierzymy, że marketing i technologia powinny być rozliczalne. Nie sprzedajemy obietnic — pokazujemy pozycje, ruch, leady i oszczędzony czas. Każdy projekt zaczynamy od danych i celu, a kończymy na raporcie, który rozumie zarząd, nie tylko specjalista.",
    en: "We believe marketing and technology should be accountable. We don't sell promises — we show rankings, traffic, leads and time saved. Every project starts with data and a goal, and ends with a report the board understands, not just a specialist.",
  },
  valuesTitle: { pl: "Nasze zasady", en: "Our principles" },
  areasTitle: { pl: "Czym się zajmujemy", en: "What we do" },
};

const VALUES = [
  {
    icon: Target,
    title: { pl: "Mierzalność", en: "Measurability" },
    desc: {
      pl: "Każde działanie ma cel i metrykę. Raportujemy liczby, nie wrażenia.",
      en: "Every action has a goal and a metric. We report numbers, not impressions.",
    },
  },
  {
    icon: Eye,
    title: { pl: "Transparentność", en: "Transparency" },
    desc: {
      pl: "Masz wgląd w postępy i decyzje na bieżąco. Bez czarnych skrzynek.",
      en: "You have ongoing insight into progress and decisions. No black boxes.",
    },
  },
  {
    icon: ShieldCheck,
    title: { pl: "Kontrola nad danymi", en: "Data ownership" },
    desc: {
      pl: "Automatyzacje i agenci AI w n8n — self-hosting i zgodność z RODO.",
      en: "Automation and AI agents in n8n — self-hosting and GDPR compliance.",
    },
  },
  {
    icon: Zap,
    title: { pl: "Konkret", en: "Pragmatism" },
    desc: {
      pl: "Wdrażamy to, co działa i się zwraca. Bez przerostu formy nad treścią.",
      en: "We deploy what works and pays off. No form over substance.",
    },
  },
];

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageHero
        eyebrow={COPY.kicker[locale]}
        title={COPY.title[locale]}
        lead={COPY.lead[locale]}
        image="about"
        imageAlt={UI.aboutAlt[locale]}
      />

      <Section>
        <p className="mx-auto max-w-3xl text-[clamp(16px,1.4vw,20px)] text-ink-2">
          {COPY.story[locale]}
        </p>
      </Section>

      <Section surface="card" bordered ariaLabelledBy="zasady">
        <SectionHeading id="zasady" title={COPY.valuesTitle[locale]} />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((zasada) => (
            <li key={zasada.title.pl} className="apios-rise rounded-lg border border-line bg-sunken p-7">
              <span className="flex size-11 items-center justify-center rounded-sm border border-line bg-card">
                <zasada.icon aria-hidden="true" size={20} className="text-accent" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-[17px]">{zasada.title[locale]}</h3>
              <p className="mt-3 text-[14px] text-ink-2">{zasada.desc[locale]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section ariaLabelledBy="obszary">
        <SectionHeading id="obszary" title={COPY.areasTitle[locale]} />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {OFFERS.map((oferta) => (
            <li
              key={oferta.slug}
              className={cardClass({ className: "apios-rise p-5 text-center" })}
            >
              <span className="mx-auto flex size-11 items-center justify-center rounded-sm border border-line bg-sunken">
                <Icon name={oferta.icon} size={20} className="text-accent" strokeWidth={1.75} />
              </span>
              <span className="mt-3 block text-[14px] text-ink">{oferta.title[locale]}</span>
            </li>
          ))}
        </ul>

        <p className="mt-10 font-mono text-[12px] text-ink-3">
          {SITE.name} — {SITE.nip}
        </p>
      </Section>

      <CtaSection locale={locale} />
    </>
  );
}
