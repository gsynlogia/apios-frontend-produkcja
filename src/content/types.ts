/**
 * Model treści APIOS — bilingwalny (pl/en).
 * Treść stron/ofert trzymana w plikach content (kolokacja), chrome (nav/footer/common)
 * w next-intl messages. Strony są server components: wybierają `locale` z params.
 */
export type Locale = "pl" | "en";

export interface Localized<T = string> {
  pl: T;
  en: T;
}

export interface OfferFeature {
  /** nazwa ikony lucide-react (np. "Search") */
  icon: string;
  title: Localized;
  desc: Localized;
}

export interface OfferStep {
  title: Localized;
  desc: Localized;
}

/**
 * Pakiet współpracy — nazwa i zakres, BEZ ceny.
 *
 * 🔴 Pola cenowego tu nie ma i ma nie być (decyzja Szymona 2026-08-25).
 * Wycena powstaje po rozmowie z klientem i zależy od zakresu, więc kwota
 * na stronie byłaby albo nieprawdziwa, albo zobowiązująca — a serwis nie
 * przyjmuje zamówień. Zamiast ceny każdy pakiet prowadzi do zapytania
 * mailowego.
 */
export interface OfferPackage {
  name: Localized;
  features: Localized[];
  highlight?: boolean;
}

export interface OfferFAQ {
  q: Localized;
  a: Localized;
}

export interface Offer {
  slug: string;
  /** nazwa ikony lucide-react */
  icon: string;
  number: string;
  /** akcent karty/hero */
  accent: "primary" | "accent";
  title: Localized;
  tagline: Localized;
  shortDescription: Localized;
  intro: Localized;
  metaTitle: Localized;
  metaDesc: Localized;
  forWhom: Localized[];
  features: OfferFeature[];
  steps: OfferStep[];
  packages: OfferPackage[];
  faq: OfferFAQ[];
}
