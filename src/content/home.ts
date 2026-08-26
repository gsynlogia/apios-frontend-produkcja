import type { Localized } from "./types";

export interface HeroSlide {
  id: string;
  number: string;
  icon: string;
  label: Localized;
  title: Localized;
  tagline: Localized;
  href: string;
}

/** Slajdy hero — jeden per kluczowy obszar APIOS (kolejność = oferta). */
/**
 * Obszar, od którego otwiera się strona.
 *
 * Kolejność slajdów zostaje bez zmian — zmienia się wyłącznie to, który jest
 * pokazany jako pierwszy. Decyzja marketingowa Szymona z 2026-08-26:
 * cyberbezpieczeństwo ma teraz wejść na pierwszy plan.
 *
 * Wpisanie tu nieistniejącego identyfikatora nie zepsuje strony — otworzy się
 * wtedy pierwszy slajd z listy.
 */
export const HERO_START = "cyberbezpieczenstwo";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "seo",
    number: "01",
    icon: "Search",
    label: { pl: "SEO", en: "SEO" },
    title: { pl: "Wejdź na szczyt wyników Google", en: "Climb to the top of Google" },
    tagline: {
      pl: "Audyty, optymalizacja techniczna, content i link building. SEO oparte na danych, nie na obietnicach.",
      en: "Audits, technical optimization, content and link building. SEO driven by data, not promises.",
    },
    href: "/oferta/seo",
  },
  {
    id: "strony-internetowe",
    number: "02",
    icon: "MonitorSmartphone",
    label: { pl: "Strony internetowe", en: "Websites" },
    title: { pl: "Szybkie strony, które sprzedają", en: "Fast websites that sell" },
    tagline: {
      pl: "Strony firmowe, sklepy i aplikacje na nowoczesnym kodzie. 100/100 w Lighthouse i SEO wbudowane od startu.",
      en: "Company sites, stores and apps on modern code. 100/100 in Lighthouse and SEO built in from day one.",
    },
    href: "/oferta/strony-internetowe",
  },
  {
    id: "katalogi-firm",
    number: "03",
    icon: "BookMarked",
    label: { pl: "Katalogi firm", en: "Business Listings" },
    title: { pl: "Bądź widoczny tam, gdzie szukają", en: "Be found where they search" },
    tagline: {
      pl: "Wizytówki w katalogach i Mapach Google, spójne NAP i opinie. Lokalna widoczność, która przyciąga klientów.",
      en: "Listings in directories and Google Maps, consistent NAP and reviews. Local visibility that brings customers.",
    },
    href: "/oferta/katalogi-firm",
  },
  {
    id: "automatyzacje-ai",
    number: "04",
    icon: "Workflow",
    label: { pl: "Automatyzacje AI", en: "AI Automation" },
    title: { pl: "Zautomatyzuj to, co powtarzalne", en: "Automate the repetitive" },
    tagline: {
      pl: "Procesy, dokumenty i integracje napędzane modelami AI. Mniej ręcznej pracy, więcej czasu na rozwój.",
      en: "Processes, documents and integrations powered by AI. Less manual work, more time to grow.",
    },
    href: "/oferta/automatyzacje-ai",
  },
  {
    id: "agenci-ai-n8n",
    number: "05",
    icon: "Bot",
    label: { pl: "Agenci AI z n8n", en: "AI Agents with n8n" },
    title: { pl: "Twoi agenci AI, Twoja kontrola", en: "Your AI agents, your control" },
    tagline: {
      pl: "Agenci AI budowani w n8n — self-hosted lub w chmurze. Integracje, narzędzia i pełna kontrola nad danymi.",
      en: "AI agents built in n8n — self-hosted or cloud. Integrations, tools and full control over your data.",
    },
    href: "/oferta/agenci-ai-n8n",
  },
  {
    id: "cyberbezpieczenstwo",
    number: "06",
    icon: "ShieldCheck",
    label: { pl: "Cyberbezpieczeństwo", en: "Cybersecurity" },
    title: { pl: "Zabezpiecz firmę, zanim zrobi to incydent", en: "Secure your business before an incident does" },
    tagline: {
      pl: "Audyty, testy penetracyjne, hardening i monitoring. Zgodność z RODO i NIS2 oraz realne wdrożenie poprawek.",
      en: "Audits, penetration tests, hardening and monitoring. GDPR and NIS2 compliance, plus real remediation.",
    },
    href: "/oferta/cyberbezpieczenstwo",
  },
  {
    id: "narzedzia-marketingowe",
    number: "07",
    icon: "Wrench",
    label: { pl: "Narzędzia marketingowe", en: "Marketing Tools" },
    title: { pl: "SEO i social media w jednym panelu", en: "SEO and social in one dashboard" },
    tagline: {
      pl: "Monitoring pozycji, planer postów i raporty white-label. Dla agencji i firm prowadzących marketing samodzielnie.",
      en: "Rank tracking, post scheduling and white-label reports. For agencies and in-house teams.",
    },
    href: "/oferta/narzedzia-marketingowe",
  },
];

export interface Stat {
  value: string;
  label: Localized;
}

export const STATS: Stat[] = [
  { value: "7", label: { pl: "obszarów specjalizacji", en: "areas of expertise" } },
  { value: "24h", label: { pl: "na wstępną wycenę", en: "to an initial quote" } },
  { value: "n8n", label: { pl: "agenci AI bez vendor lock-in", en: "AI agents, no vendor lock-in" } },
  { value: "100%", label: { pl: "raportów opartych na danych", en: "data-based reporting" } },
];

export interface WhyItem {
  icon: string;
  title: Localized;
  desc: Localized;
}

export const WHY_US: WhyItem[] = [
  {
    icon: "LineChart",
    title: { pl: "Decyzje oparte na danych", en: "Data-driven decisions" },
    desc: {
      pl: "Każde działanie SEO i marketingowe rozliczamy liczbami: pozycje, ruch, konwersje, ROI.",
      en: "Every SEO and marketing action is measured: rankings, traffic, conversions, ROI.",
    },
  },
  {
    icon: "Code2",
    title: { pl: "Budujemy, nie tylko doradzamy", en: "We build, not just advise" },
    desc: {
      pl: "Strony, aplikacje, automatyzacje i agenci AI — łączymy SEO, marketing i własne oprogramowanie w działające procesy.",
      en: "Sites, apps, automations and AI agents — we connect SEO, marketing and our own software into working processes.",
    },
  },
  {
    icon: "ShieldCheck",
    title: { pl: "Bezpieczeństwo i kontrola", en: "Security and control" },
    desc: {
      pl: "Audyty bezpieczeństwa, self-hosting i zgodność z RODO/NIS2. Twoje dane i systemy zostają pod Twoją kontrolą.",
      en: "Security audits, self-hosting and GDPR/NIS2 compliance. Your data and systems stay under your control.",
    },
  },
  {
    icon: "Handshake",
    title: { pl: "Partner, nie podwykonawca", en: "A partner, not a vendor" },
    desc: {
      pl: "Pracujemy w modelu white-label dla agencji i bezpośrednio z firmami. Jasne zasady i raporty.",
      en: "We work white-label for agencies and directly with companies. Clear terms and reporting.",
    },
  },
];

export interface ProcessStep {
  number: string;
  title: Localized;
  desc: Localized;
}

export const PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: { pl: "Diagnoza", en: "Diagnosis" },
    desc: {
      pl: "Audyt widoczności, procesów i danych. Ustalamy cele i mierniki sukcesu.",
      en: "Audit of visibility, processes and data. We set goals and success metrics.",
    },
  },
  {
    number: "02",
    title: { pl: "Strategia", en: "Strategy" },
    desc: {
      pl: "Plan działań: SEO, katalogi, narzędzia, automatyzacje lub agenci AI — dobrane do celu.",
      en: "Action plan: SEO, listings, tools, automation or AI agents — matched to the goal.",
    },
  },
  {
    number: "03",
    title: { pl: "Wdrożenie", en: "Implementation" },
    desc: {
      pl: "Realizujemy i integrujemy. Transparentnie, z dostępem do postępów na bieżąco.",
      en: "We build and integrate. Transparently, with ongoing access to progress.",
    },
  },
  {
    number: "04",
    title: { pl: "Optymalizacja", en: "Optimization" },
    desc: {
      pl: "Mierzymy, raportujemy i poprawiamy. Stały wzrost zamiast jednorazowego efektu.",
      en: "We measure, report and improve. Steady growth instead of a one-off effect.",
    },
  },
];
