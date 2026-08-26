import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// next-intl plugin — ścieżka do getRequestConfig.
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 414, 640, 750, 828, 1024, 1200, 1440, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 192, 256, 384],
    qualities: [75, 85, 90, 95],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      { protocol: "https", hostname: "v3b.fal.media", pathname: "/**" },
      { protocol: "https", hostname: "fal.media", pathname: "/**" },
    ],
  },
  compress: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,

  experimental: {
    // Arkusz stylów trafia wprost do dokumentu zamiast osobnego pliku.
    // Osobny plik blokuje malowanie i kosztuje dodatkową podróż do serwera —
    // przy łączu komórkowym to zauważalna część czasu do pierwszej treści.
    inlineCss: true,
  },

  /**
   * Znacznik wersji zasobów, doklejany do adresów zdjęć jako `?v=`.
   *
   * Powód: pliki zdjęć leżą w pamięci przeglądarki rok (`immutable`), a ich
   * nazwy NIE zawierają odcisku zawartości — podmiana zdjęcia zostawia tę samą
   * nazwę, więc przeglądarka nadal pokazuje stare. Człowiek musiałby odświeżyć
   * stronę z pominięciem pamięci podręcznej, a tego nikt nie robi i nikt nie ma
   * obowiązku wiedzieć, że tak się da.
   *
   * Wartość zmienia się przy każdym budowaniu, więc po wdrożeniu adres zdjęcia
   * jest nowy i przeglądarka pobiera je od nowa. Można ją narzucić z zewnątrz
   * (`WERSJA_ZASOBOW`), żeby dwa budowania tego samego kodu dały ten sam adres.
   */
  env: {
    WERSJA_ZASOBOW: process.env.WERSJA_ZASOBOW ?? String(Date.now()),
  },

  async headers() {
    return [
      {
        /* Dokumenty HTML: przeglądarka ma PYTAĆ serwer przy każdym wejściu.
           Bez tego Next podawał stronę z nagłówkiem `s-maxage=31536000`
           i pośrednicy trzymali ją rok — po wdrożeniu człowiek widział starą
           wersję serwisu, dopóki sam nie wyczyścił pamięci przeglądarki.
           Sprawdzone na produkcji 2026-08-26.

           `max-age=0, must-revalidate` nie znaczy „pobieraj wszystko od nowa":
           przy niezmienionej stronie serwer odpowiada krótkim „bez zmian"
           (304) na podstawie znacznika ETag, więc koszt jest znikomy.

           Wzorzec adresu pomija pliki, których nazwa zawiera odcisk zawartości
           (`_next/static`) oraz zdjęcia i czcionki — te mogą leżeć w pamięci
           przeglądarki rok, bo każda zmiana daje im nową nazwę. */
        source: "/((?!_next/static|_next/image|images/|fonts/).*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        // Pliki czcionek nie zmieniają się w miejscu — nowy krój dostaje nową
        // nazwę. Domyślnie Next podaje je z `max-age=0`, więc przeglądarka pyta
        // o nie przy każdej wizycie. Roczny cache oszczędza ten ruch.
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // To samo dotyczy fotografii serwisu: warianty mają szerokość w nazwie
        // pliku, więc podmiana zdjęcia zawsze daje nową nazwę. Bez tej reguły
        // Next podawał je z `max-age=0` i przeglądarka pytała o każde zdjęcie
        // przy każdym wejściu — sprawdzone na produkcji 2026-07-31.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
