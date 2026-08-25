import type { Localized } from "./types";

/**
 * Dane firmy APIOS — jedyne źródło prawdy dla nagłówka, stopki, strony kontaktu
 * i dokumentów prawnych.
 *
 * 🔴 Pola ustawione na `null` są ŚWIADOMIE WYŁĄCZONE, nie zapomniane.
 * Nie znamy numeru telefonu, numeru NIP ani adresów profili społecznościowych,
 * a wpisanie tam czegokolwiek „na razie" oznaczałoby nieprawdziwe dane na stronie
 * firmy — w polityce prywatności i regulaminie także dane rejestrowe.
 * Komponenty pomijają każde pole, które jest `null`, więc samo uzupełnienie
 * wartości tutaj przywraca element na stronę.
 * (Rozkaz Szymona 2026-08-25: dane kontaktowe prawdziwe, telefon ukryć.)
 */
export const SITE = {
  /** Marka — logo, tytuły, nazwa w interfejsie. */
  name: "APIOS",
  /** Pełna nazwa rejestrowa — dokumenty prawne i stopka. */
  legalName: "APIOS sp. z o.o.",
  domain: "apios.pl",
  url: "https://apios.pl",
  email: "bok@apios.pl",
  /** Brak numeru — patrz uwaga wyżej. */
  phone: null as string | null,
  phoneHref: null as string | null,
  address: {
    street: "ul. Kartuska 422A",
    zip: "80-125",
    city: "Gdańsk",
    country: { pl: "Polska", en: "Poland" } as Localized,
    /** Współrzędne siedziby — pinezka na mapie w zakładce kontaktu.
        Ustalone z OpenStreetMap (Nominatim) dla adresu powyżej. */
    coords: { lat: 54.3455873, lon: 18.5325442 },
  },
  /** Brak numeru NIP — w dokumentach prawnych zostaje sama nazwa firmy. */
  nip: null as string | null,
  /** Brak profili — ikony w stopce nie renderują się, dopóki to `null`. */
  social: {
    linkedin: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
  },
  tagline: {
    pl: "Widoczność, oprogramowanie i automatyzacja AI dla Twojej firmy.",
    en: "Visibility, software and AI automation for your business.",
  } as Localized,
};

/**
 * Nazwa rejestrowa z numerem NIP — albo sama nazwa, gdy numeru nie znamy.
 *
 * Powód obecności: ten sam zapis pojawia się w polityce prywatności, regulaminie
 * i stopce. Bez wspólnej funkcji każde z tych miejsc musiałoby osobno pamiętać
 * o przypadku braku numeru — a to dokładnie ten drobiazg, który zostaje
 * przeoczony i ląduje na stronie jako puste nawiasy.
 */
export function firmaZNip(): string {
  return SITE.nip === null ? SITE.legalName : `${SITE.legalName}, ${SITE.nip}`;
}

/** Adres siedziby w jednej linii. */
export function adresJednolinijkowy(): string {
  return `${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}`;
}

/** Główne pozycje nawigacji (poza mega-menu oferty). */
export interface NavLink {
  href: string;
  label: Localized;
  icon: string;
  external?: boolean;
  highlight?: boolean;
}

export const MAIN_NAV: NavLink[] = [
  {
    href: "/oferta/strony-internetowe",
    label: { pl: "Rozwiązania webowe", en: "Web solutions" },
    icon: "MonitorSmartphone",
  },
  {
    href: "/oferta/agenci-ai-n8n",
    label: { pl: "Agenci AI", en: "AI agents" },
    icon: "Bot",
  },
  {
    href: "/oferta/cyberbezpieczenstwo",
    label: { pl: "Cyberochrona", en: "Cyber protection" },
    icon: "ShieldCheck",
  },
  {
    href: "/oferta/e-konsultacja",
    label: { pl: "e-Konsultacja", en: "e-Consultation" },
    icon: "CalendarClock",
    highlight: true,
  },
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
  { href: "/oferta", label: { pl: "Cała oferta", en: "All services" } },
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
