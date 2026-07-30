import type { Localized } from "./types";

/**
 * Dane firmy APIOS + kontakt + linki. Single source of truth dla Header/Footer/Kontakt.
 * Telefon/e-mail/adres — placeholdery do podmiany na realne dane firmy.
 */
export const SITE = {
  name: "APIOS",
  domain: "apios.pl",
  url: "https://apios.pl",
  email: "kontakt@apios.pl",
  phone: "+48 600 000 000",
  phoneHref: "+48600000000",
  address: {
    street: "ul. Przykładowa 1",
    zip: "00-001",
    city: "Warszawa",
    country: { pl: "Polska", en: "Poland" } as Localized,
  },
  nip: "NIP 000-000-00-00",
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
    x: "https://x.com/",
  },
  tagline: {
    pl: "Widoczność, oprogramowanie i automatyzacja AI dla Twojej firmy.",
    en: "Visibility, software and AI automation for your business.",
  } as Localized,
};

/** Główne pozycje nawigacji (poza mega-menu oferty). */
export interface NavLink {
  href: string;
  label: Localized;
  icon: string;
  external?: boolean;
  highlight?: boolean;
}

export const MAIN_NAV: NavLink[] = [
  { href: "/oferta", label: { pl: "Oferta", en: "Services" }, icon: "LayoutGrid", highlight: false },
  { href: "/realizacje", label: { pl: "Realizacje", en: "Case studies" }, icon: "Award" },
  { href: "/blog", label: { pl: "Blog", en: "Blog" }, icon: "BookOpen" },
  { href: "/o-nas", label: { pl: "O nas", en: "About" }, icon: "Building2" },
  { href: "/kontakt", label: { pl: "Kontakt", en: "Contact" }, icon: "Mail" },
];

/**
 * Kolumna „Zasoby" w stopce — skróty do rzeczy, których ludzie szukają
 * najczęściej. Każda pozycja prowadzi do istniejącej strony; nazwa opisuje
 * potrzebę użytkownika, a nie nazwę produktu.
 */
export const FOOTER_RESOURCES: { href: string; label: Localized }[] = [
  { href: "/kontakt", label: { pl: "Audyt widoczności", en: "Visibility audit" } },
  {
    href: "/oferta/narzedzia-marketingowe",
    label: { pl: "Raporty white-label", en: "White-label reports" },
  },
  {
    href: "/oferta/cyberbezpieczenstwo",
    label: { pl: "Zgodność RODO i NIS2", en: "GDPR and NIS2 compliance" },
  },
  { href: "/mapa-strony", label: { pl: "Mapa strony", en: "Sitemap" } },
];

export const FOOTER_LEGAL = [
  { href: "/polityka-prywatnosci", label: { pl: "Polityka prywatności", en: "Privacy Policy" } as Localized },
  { href: "/regulamin", label: { pl: "Regulamin", en: "Terms" } as Localized },
  { href: "/mapa-strony", label: { pl: "Mapa strony", en: "Sitemap" } as Localized },
];
