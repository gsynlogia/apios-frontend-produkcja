import type { Localized } from "./types";

/**
 * Treści sekcji uzupełniających (social proof, technologie) — strona główna.
 * Dane przykładowe (PoC); do podmiany na realne referencje/klientów.
 */

export interface Testimonial {
  quote: Localized;
  author: string;
  role: Localized;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      pl: "W cztery miesiące ruch organiczny wzrósł o 140%, a liczba zapytań ze strony podwoiła się. Raporty są konkretne — wiem, za co płacę.",
      en: "In four months organic traffic grew 140% and inquiries from the site doubled. The reports are concrete — I know what I pay for.",
    },
    author: "Marta Lewandowska",
    role: { pl: "Właścicielka, salon kosmetyczny", en: "Owner, beauty salon" },
    initials: "ML",
  },
  {
    quote: {
      pl: "Automatyzacja obsługi zapytań w n8n zdjęła z zespołu kilkanaście godzin tygodniowo. Wdrożenie było szybkie i bez chaosu.",
      en: "Automating inquiry handling in n8n saved the team a dozen-plus hours a week. The rollout was fast and chaos-free.",
    },
    author: "Tomasz Krawczyk",
    role: { pl: "Dyrektor operacyjny, e-commerce", en: "COO, e-commerce" },
    initials: "TK",
  },
  {
    quote: {
      pl: "Nowa strona ładuje się błyskawicznie i od startu jest widoczna w Google. Audyt bezpieczeństwa dał nam spokój przed wdrożeniem NIS2.",
      en: "The new site loads instantly and ranks from day one. The security audit gave us peace of mind before NIS2.",
    },
    author: "Anna Zielińska",
    role: { pl: "Prezeska, firma usługowa B2B", en: "CEO, B2B services" },
    initials: "AZ",
  },
];

export interface Client {
  name: string;
  /** Adres organizacji — pas prowadzi do niej, gdy jest publiczny. */
  href?: string;
}

/**
 * „Zaufali nam" — organizacje, z którymi realnie pracujemy.
 *
 * 🔴 Lista musi zostać PRAWDZIWA. Wcześniej stały tu nazwy wymyślone na potrzeby
 * makiety (Nordmet, MediClinic, FitZone…) — a pas „zaufali nam" z fikcyjnymi
 * firmami to po prostu nieprawda o kliencie, którego nie ma. Podmienione na
 * wskazanie Szymona 2026-08-26.
 *
 * Nowy wpis dodajemy wyłącznie wtedy, gdy współpraca faktycznie miała miejsce
 * i jest do potwierdzenia.
 */
export const CLIENTS: Client[] = [
  { name: "S4 Group", href: "https://s4g.pl" },
  { name: "WSB Merito Gdańsk", href: "https://www.merito.pl/gdansk" },
  { name: "CodeMe" },
  { name: "Global Synlogia" },
  { name: "Nasze Banino" },
  { name: "system-app.pl", href: "https://system-app.pl" },
  { name: "bezhaczyka.pl", href: "https://bezhaczyka.pl" },
];

export interface TechGroup {
  title: Localized;
  items: string[];
}

export const TECHNOLOGIES: TechGroup[] = [
  {
    title: { pl: "Strony i aplikacje", en: "Sites & apps" },
    items: ["Next.js", "React", "TypeScript", "Tailwind", "WordPress", "Node.js"],
  },
  {
    title: { pl: "Automatyzacje i AI", en: "Automation & AI" },
    items: ["n8n", "OpenAI", "Claude", "RAG", "Webhooks", "REST/GraphQL"],
  },
  {
    title: { pl: "SEO i dane", en: "SEO & data" },
    items: ["Google Search Console", "GA4", "Looker Studio", "Ahrefs", "Schema.org"],
  },
  {
    title: { pl: "Bezpieczeństwo i hosting", en: "Security & hosting" },
    items: ["Docker", "Caddy", "Cloudflare", "Let's Encrypt", "Backupy 3-2-1"],
  },
];
