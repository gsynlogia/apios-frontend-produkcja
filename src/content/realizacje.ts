import type { Localized } from "./types";

/**
 * Realizacje / case studies (PoC — dane przykładowe). `image` = slug obrazu z
 * public/images/hero (reużycie wariantów AVIF/WebP, bez nowych generacji).
 */
export interface CaseStudy {
  slug: string;
  image: string; // slug obrazu hero (seo | strony-internetowe | ...)
  client: string;
  sector: Localized;
  title: Localized;
  challenge: Localized;
  solution: Localized;
  results: Localized[];
  tags: string[];
}

/**
 * 🔴 NAZWY KLIENTÓW SĄ WYMYŚLONE — to materiał makietowy.
 *
 * Zakładka „Realizacje" jest wyłączona (katalog `app/_wylaczone/`). Zanim
 * kiedykolwiek wróci, te nazwy MUSZĄ zostać zastąpione prawdziwymi wdrożeniami
 * — opis realizacji dla firmy, której nie ma, to nieprawda o kliencie.
 * Pas „zaufali nam" na stronie głównej został z tego powodu przepisany
 * na prawdziwe organizacje (2026-08-26).
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "seo-lokalne-klinika",
    image: "seo",
    client: "MediClinic",
    sector: { pl: "Medycyna", en: "Healthcare" },
    title: { pl: "Wzrost ruchu lokalnego o 140% dla kliniki", en: "140% local traffic growth for a clinic" },
    challenge: { pl: "Klinika ginęła w wynikach lokalnych mimo dobrej opinii pacjentów.", en: "The clinic was invisible in local results despite great patient reviews." },
    solution: { pl: "Audyt techniczny, optymalizacja Wizytówki Google, spójne NAP, content pod frazy problemowe i lokalne.", en: "Technical audit, Google Business Profile optimization, consistent NAP, content for local and problem-based queries." },
    results: [
      { pl: "+140% ruchu organicznego w 4 miesiące", en: "+140% organic traffic in 4 months" },
      { pl: "x2 liczba zapytań ze strony", en: "2× inquiries from the site" },
      { pl: "TOP 3 na 18 fraz lokalnych", en: "Top 3 for 18 local keywords" },
    ],
    tags: ["SEO", "SEO lokalne", "Google Business Profile"],
  },
  {
    slug: "sklep-next-commerce",
    image: "strony-internetowe",
    client: "GreenBud",
    sector: { pl: "E-commerce", en: "E-commerce" },
    title: { pl: "Szybki sklep na Next.js — 100/100 Lighthouse", en: "Fast Next.js store — 100/100 Lighthouse" },
    challenge: { pl: "Wolny sklep na ciężkim systemie tracił klientów na mobile.", en: "A slow store on a heavy platform was losing mobile customers." },
    solution: { pl: "Migracja na lekki stack Next.js, optymalizacja obrazów i Core Web Vitals, integracja płatności.", en: "Migration to a lightweight Next.js stack, image and Core Web Vitals optimization, payment integration." },
    results: [
      { pl: "Lighthouse 100/100 desktop i mobile", en: "Lighthouse 100/100 desktop and mobile" },
      { pl: "-60% czasu ładowania", en: "-60% load time" },
      { pl: "+28% konwersji na mobile", en: "+28% mobile conversion" },
    ],
    tags: ["Strony internetowe", "E-commerce", "Wydajność"],
  },
  {
    slug: "automatyzacja-ofert-n8n",
    image: "automatyzacje-ai",
    client: "Nordmet",
    sector: { pl: "Produkcja", en: "Manufacturing" },
    title: { pl: "Automatyzacja ofertowania w n8n", en: "Quote automation in n8n" },
    challenge: { pl: "Przygotowanie oferty zajmowało handlowcom godziny ręcznej pracy.", en: "Preparing a quote took the sales team hours of manual work." },
    solution: { pl: "Agent AI w n8n: zbiera dane z zapytania, generuje wstępną ofertę i kieruje do akceptacji.", en: "An AI agent in n8n collects inquiry data, generates a draft quote and routes it for approval." },
    results: [
      { pl: "-14 godzin pracy zespołu tygodniowo", en: "-14 team hours per week" },
      { pl: "Czas reakcji z 2 dni do 2 godzin", en: "Response time from 2 days to 2 hours" },
      { pl: "Self-hosted — pełna kontrola nad danymi", en: "Self-hosted — full data control" },
    ],
    tags: ["Automatyzacje AI", "Agenci n8n"],
  },
  {
    slug: "audyt-bezpieczenstwa-b2b",
    image: "cyberbezpieczenstwo",
    client: "LexPartners",
    sector: { pl: "Usługi prawne", en: "Legal services" },
    title: { pl: "Audyt i hardening przed NIS2", en: "Audit and hardening before NIS2" },
    challenge: { pl: "Kancelaria przetwarzała wrażliwe dane bez sformalizowanych procedur bezpieczeństwa.", en: "The firm processed sensitive data without formal security procedures." },
    solution: { pl: "Audyt, test penetracyjny aplikacji, hardening serwerów, backupy 3-2-1, uporządkowanie RODO/NIS2.", en: "Audit, application pentest, server hardening, 3-2-1 backups, GDPR/NIS2 alignment." },
    results: [
      { pl: "Zamknięte wszystkie podatności krytyczne i wysokie", en: "All critical and high vulnerabilities closed" },
      { pl: "Backupy z testem odtwarzania", en: "Backups with restore testing" },
      { pl: "Zgodność z wymogami NIS2", en: "Compliance with NIS2 requirements" },
    ],
    tags: ["Cyberbezpieczeństwo", "RODO", "NIS2"],
  },
  {
    slug: "katalogi-siec-franczyza",
    image: "katalogi-firm",
    client: "FitZone",
    sector: { pl: "Fitness", en: "Fitness" },
    title: { pl: "Spójne wizytówki dla sieci 12 klubów", en: "Consistent listings for a 12-club chain" },
    challenge: { pl: "Rozbieżne dane NAP w katalogach myliły klientów i Google.", en: "Inconsistent NAP data across directories confused customers and Google." },
    solution: { pl: "Ujednolicenie NAP, wizytówki Google per lokalizacja, dystrybucja do katalogów, monitoring opinii.", en: "NAP unification, per-location Google profiles, directory distribution, review monitoring." },
    results: [
      { pl: "Spójne dane w 40+ katalogach", en: "Consistent data across 40+ directories" },
      { pl: "+35% tras dojazdu z Map Google", en: "+35% Google Maps directions" },
      { pl: "Średnia ocena 4.8 w całej sieci", en: "4.8 average rating across the chain" },
    ],
    tags: ["Katalogi firm", "SEO lokalne"],
  },
  {
    slug: "panel-marketingowy-agencja",
    image: "narzedzia-marketingowe",
    client: "AutoServ",
    sector: { pl: "Motoryzacja", en: "Automotive" },
    title: { pl: "Panel SEO i social w jednym miejscu", en: "SEO and social in one dashboard" },
    challenge: { pl: "Raportowanie z wielu narzędzi pochłaniało dzień pracy w miesiącu.", en: "Reporting from many tools consumed a workday each month." },
    solution: { pl: "Wdrożenie panelu z monitoringiem pozycji, plannerem postów i automatycznymi raportami white-label.", en: "A dashboard with rank tracking, post scheduling and automated white-label reports." },
    results: [
      { pl: "Raport miesięczny generowany automatycznie", en: "Monthly report generated automatically" },
      { pl: "Wszystkie kanały w jednym widoku", en: "All channels in one view" },
      { pl: "-1 dzień pracy administracyjnej / mc", en: "-1 admin workday per month" },
    ],
    tags: ["Narzędzia marketingowe", "Raportowanie"],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
