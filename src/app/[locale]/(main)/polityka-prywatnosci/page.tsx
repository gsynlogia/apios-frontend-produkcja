import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { SITE } from "@/content/site";
import type { Locale } from "@/content/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Polityka prywatności — APIOS" : "Privacy Policy — APIOS",
    alternates: { canonical: pl ? "/polityka-prywatnosci" : "/en/polityka-prywatnosci" },
    robots: { index: false },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const pl = locale === "pl";

  const sections = pl
    ? [
        ["1. Administrator danych", `Administratorem danych osobowych jest ${SITE.name} (${SITE.nip}), ${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}. Kontakt: ${SITE.email}.`],
        ["2. Zakres i cel przetwarzania", "Przetwarzamy dane podane w formularzu kontaktowym (imię i nazwisko, e-mail, telefon, treść wiadomości) wyłącznie w celu odpowiedzi na zapytanie i przedstawienia oferty. Podanie danych jest dobrowolne, ale niezbędne do kontaktu."],
        ["3. Podstawa prawna", "Dane przetwarzamy na podstawie art. 6 ust. 1 lit. b oraz f RODO (podjęcie działań na żądanie osoby oraz prawnie uzasadniony interes administratora)."],
        ["4. Okres przechowywania", "Dane przechowujemy przez czas niezbędny do obsługi zapytania oraz przez okres wynikający z przepisów (np. przedawnienie roszczeń)."],
        ["5. Pliki cookie", "Strona wykorzystuje pliki cookie niezbędne do działania oraz — za zgodą — analityczne i marketingowe. Zgodą zarządzasz w bannerze cookie."],
        ["6. Twoje prawa", "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu i skargi do Prezesa UODO."],
        ["7. Zmiany", "Polityka może być aktualizowana. Aktualna wersja jest zawsze dostępna na tej stronie."],
      ]
    : [
        ["1. Data controller", `The data controller is ${SITE.name} (${SITE.nip}), ${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}. Contact: ${SITE.email}.`],
        ["2. Scope and purpose", "We process data provided in the contact form (name, email, phone, message) solely to respond to your inquiry and prepare an offer. Providing data is voluntary but necessary for contact."],
        ["3. Legal basis", "We process data under Art. 6(1)(b) and (f) GDPR (steps taken at the request of the data subject and the controller's legitimate interest)."],
        ["4. Retention", "We keep data for as long as necessary to handle the inquiry and for periods required by law (e.g. limitation of claims)."],
        ["5. Cookies", "The site uses cookies necessary for operation and — with consent — analytics and marketing cookies. Manage consent in the cookie banner."],
        ["6. Your rights", "You have the right to access, rectify, erase, restrict, port your data, and to object and lodge a complaint with the supervisory authority."],
        ["7. Changes", "This policy may be updated. The current version is always available on this page."],
      ];

  return (
    <>
      <PageHero
        title={pl ? "Polityka prywatności" : "Privacy Policy"}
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
