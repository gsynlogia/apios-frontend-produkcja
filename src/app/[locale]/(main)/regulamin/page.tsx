import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { SITE, firmaZNip, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Regulamin — APIOS" : "Terms of Service — APIOS",
    alternates: { canonical: pl ? "/regulamin" : "/en/regulamin" },
    robots: { index: false },
  };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pl = locale === "pl";

  const sections = pl
    ? [
        ["1. Postanowienia ogólne", `Niniejszy regulamin określa zasady korzystania ze strony ${SITE.domain} oraz świadczenia usług przez ${firmaZNip()} z siedzibą pod adresem ${adresJednolinijkowy()}.`],
        ["2. Zakres usług", "APIOS świadczy usługi z zakresu SEO, prowadzenia wizytówek w katalogach firm, narzędzi marketingowych, automatyzacji AI oraz budowy agentów AI w n8n. Szczegóły i wycena ustalane są indywidualnie."],
        ["3. Zawarcie umowy", "Zapytanie przez formularz nie stanowi zawarcia umowy. Umowa zawierana jest po akceptacji oferty przez obie strony w formie pisemnej lub elektronicznej."],
        ["4. Płatności", "Ceny podane w ofercie są cenami netto i nie zawierają podatku VAT, chyba że wskazano inaczej. Warunki płatności określa indywidualna umowa."],
        ["5. Odpowiedzialność", "APIOS realizuje usługi z należytą starannością. Pozycje w wyszukiwarkach zależą od algorytmów zewnętrznych dostawców i nie są gwarantowane."],
        ["6. Reklamacje", `Reklamacje należy zgłaszać na adres ${SITE.email}. Rozpatrujemy je w terminie do 14 dni.`],
        ["7. Postanowienia końcowe", "W sprawach nieuregulowanych stosuje się przepisy prawa polskiego."],
      ]
    : [
        ["1. General provisions", `These terms set out the rules for using ${SITE.domain} and for services provided by ${firmaZNip()}, registered at ${adresJednolinijkowy()}.`],
        ["2. Scope of services", "APIOS provides SEO, business-directory listing management, marketing tools, AI automation and n8n AI agent development. Details and pricing are agreed individually."],
        ["3. Conclusion of contract", "Submitting the form does not constitute a contract. A contract is concluded after both parties accept the offer in written or electronic form."],
        ["4. Payments", "Prices in the offer are net and exclude VAT unless stated otherwise. Payment terms are set in the individual agreement."],
        ["5. Liability", "APIOS performs services with due diligence. Search rankings depend on third-party algorithms and are not guaranteed."],
        ["6. Complaints", `Complaints should be sent to ${SITE.email}. We handle them within 14 days.`],
        ["7. Final provisions", "Matters not covered here are governed by Polish law."],
      ];

  return (
    <>
      <PageHero
        title={pl ? "Regulamin" : "Terms of Service"}
        lead={
          pl
            ? "Dokument informacyjny — wzór do weryfikacji prawnej."
            : "Informational document — template subject to legal review."
        }
      />

      <Section>
        <div className="mx-auto max-w-3xl space-y-10">
          {sections.map(([naglowek, tresc]) => (
            <section key={naglowek}>
              <h2 className="text-[19px]">{naglowek}</h2>
              <p className="mt-3 text-[14.5px] text-ink-2">{tresc}</p>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
