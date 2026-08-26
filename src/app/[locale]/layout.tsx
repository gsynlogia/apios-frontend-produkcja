import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import { routing } from "@/i18n/routing";

/**
 * Locale-aware layout (Faza 4 i18n, ADR 0002 + 0003).
 *
 * Owrap-uje cala aplikacje pod `[locale]/` w `<html lang>` + `<body>` + Providers
 * + `NextIntlClientProvider`. Root `src/app/layout.tsx` jest minimal pass-through.
 *
 * `setRequestLocale(locale)` wymagane dla statycznego renderingu (next-intl docs).
 */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // Po hasLocale `locale` ma typ `Locale` ("pl" | "en").
  const typedLocale: Locale = locale;
  setRequestLocale(typedLocale);

  return (
    <html lang={typedLocale} suppressHydrationWarning>
      <head>
        {/* Z wyprzedzeniem wczytujemy wyłącznie krój nagłówkowy — to on maluje
            największy element ekranu, więc od niego zależy wskaźnik LCP. Tekst
            pomocniczy dociąga się normalnie i podmienia po drodze.
            Obie odmiany znaków są konieczne: w „latin-ext" mieszkają polskie
            znaki (ą, ę, ł, ś, ź, ż), więc bez niej czeka niemal każde zdanie. */}
        <link rel="preload" href="/fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/instrument-sans-latin-ext.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />

        {/* Ustawienia dostępności czytamy PRZED pierwszym malowaniem strony.
            Bez tego osoba z włączonym powiększeniem zobaczyłaby najpierw stronę
            w zwykłym rozmiarze, a dopiero po chwili powiększoną — czyli mrugnięcie
            dokładnie tam, gdzie najbardziej przeszkadza.

            Skrypt jest maleńki i celowo bez zależności: sam odczyt zapisu
            i ustawienie trzech atrybutów. Cichy `catch` jest tu na miejscu —
            gdy pamięć przeglądarki jest zablokowana, strona ma się otworzyć
            w ustawieniach domyślnych, a nie zatrzymać z błędem. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var u=JSON.parse(localStorage.getItem("apios-dostepnosc")||"{}"),d=document.documentElement;d.dataset.tekst=u.tekst==="duzy"||u.tekst==="bardzo-duzy"?u.tekst:"zwykly";d.dataset.kontrast=u.kontrast==="wysoki"||u.kontrast==="zolty"||u.kontrast==="systemowy"?u.kontrast:"zwykly";d.dataset.podkreslenia=u.podkreslenia===true?"tak":"nie"}catch(e){}`,
          }}
        />
      </head>
      <body>
        {/* Dostawca podaje wyłącznie język — BEZ paczki tłumaczeń. Tekst serwisu
            pochodzi z `content/ui.ts` i jest wstawiany na serwerze, więc słownik
            po stronie przeglądarki byłby martwym balastem. Sam dostawca musi
            zostać: korzysta z niego odnośnik świadomy języka. */}
        <NextIntlClientProvider locale={typedLocale}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
