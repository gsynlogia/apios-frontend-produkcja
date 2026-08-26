import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { AiNotice } from "@/components/AiNotice";
import { CookieConsentLazy } from "@/components/CookieConsentLazy";
import { BelkaDostepnosci } from "@/components/dostepnosc/BelkaDostepnosci";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { routing } from "@/i18n/routing";

export default async function MainLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  // Next generuje typ z `locale: string`; zawężenie robimy poniżej, żeby
  // reszta układu pracowała już na konkretnym języku, a nie na dowolnym napisie.
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-page">
      {/* Skrót dla nawigacji klawiaturą — pierwszy element w kolejności Tab. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        {locale === "pl" ? "Przejdź do treści" : "Skip to content"}
      </a>

      {/* Pas dostępności i nawigacja przyklejone RAZEM, jednym wspólnym
          kontenerem. Powód: narzędzia dostępności muszą być pod ręką przez cały
          czas czytania strony, a nie tylko na samej górze — osoba, która potrzebuje
          powiększyć tekst w połowie artykułu, nie ma wracać po nie na początek.
          Wspólny kontener zamiast dwóch osobnych `sticky` z wyliczonym odstępem:
          wysokość pasa zmienia się razem z powiększeniem tekstu, więc każda
          sztywna wartość szybko przestałaby się zgadzać. */}
      <div className="sticky top-0 z-50">
        <BelkaDostepnosci locale={locale} />
        <Header locale={locale} />
      </div>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {/* Nota o AI stoi POD treścią i NAD stopką — czyli na samym dole każdej
          podstrony, tak jak wymaga tego obowiązek ujawnienia. */}
      <AiNotice locale={locale} />
      <Footer locale={locale} />
      <CookieConsentLazy locale={locale} />
    </div>
  );
}
