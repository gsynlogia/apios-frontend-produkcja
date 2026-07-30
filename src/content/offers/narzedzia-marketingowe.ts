import type { Offer } from "../types";

export const offerNarzedziaMarketingowe: Offer = {
  slug: "narzedzia-marketingowe",
  icon: "Wrench",
  number: "07",
  accent: "primary",
  title: {
    pl: "Narzędzia marketingowe dla SEO i social media",
    en: "Marketing tools for SEO and social media",
  },
  tagline: {
    pl: "Jeden panel: pozycje w Google, treści, social media i raporty",
    en: "One panel: Google rankings, content, social media and reports",
  },
  shortDescription: {
    pl: "Platforma łącząca monitoring SEO, research słów kluczowych, planowanie i autopublikację postów w social media oraz raporty white-label dla agencji.",
    en: "A platform combining SEO monitoring, keyword research, scheduling and auto-publishing of social media posts, and white-label reports for agencies.",
  },
  intro: {
    pl: "Dostarczamy jeden zestaw narzędzi do prowadzenia marketingu w wyszukiwarkach i w social mediach — bez przeskakiwania między kilkunastoma subskrypcjami. W jednym panelu sprawdzisz pozycje słów kluczowych i widoczność, przeprowadzisz audyt techniczny strony, porównasz się z konkurencją, wygenerujesz i zaplanujesz treści (również z pomocą AI), a posty opublikujesz automatycznie na Facebooku, Instagramie, LinkedIn, TikToku i w Google Business. Agencje dostają tryb white-label z własnym logo i domeną oraz raporty dla klientów; firmy prowadzące marketing samodzielnie — prosty tryb self-service. Integracje z Google Search Console, GA4 i Meta zapewniają dane z pierwszej ręki.",
    en: "We deliver one toolkit for running search and social media marketing — without juggling a dozen separate subscriptions. In a single panel you can track keyword rankings and visibility, run a technical site audit, benchmark against competitors, generate and schedule content (including with AI), and auto-publish posts to Facebook, Instagram, LinkedIn, TikTok and Google Business. Agencies get a white-label mode with their own logo and domain plus client-ready reports; companies running marketing in-house get a simple self-service mode. Integrations with Google Search Console, GA4 and Meta provide first-party data.",
  },
  metaTitle: {
    pl: "Narzędzia marketingowe SEO i social media — APIOS",
    en: "Marketing tools for SEO and social media — APIOS",
  },
  metaDesc: {
    pl: "Panel do monitoringu pozycji SEO, researchu słów kluczowych, audytu, analizy konkurencji oraz planowania i autopublikacji postów w social media. White-label dla agencji i self-service dla firm.",
    en: "A panel for SEO rank tracking, keyword research, audits, competitor analysis and scheduling plus auto-publishing of social media posts. White-label for agencies and self-service for companies.",
  },
  forWhom: [
    {
      pl: "Agencje marketingowe obsługujące wielu klientów, które potrzebują raportów white-label i jednego panelu do zarządzania kampaniami.",
      en: "Marketing agencies serving multiple clients that need white-label reports and a single panel to manage campaigns.",
    },
    {
      pl: "Freelancerzy i specjaliści SEO/social media, którzy chcą ograniczyć liczbę subskrypcji i pracować szybciej.",
      en: "Freelancers and SEO/social media specialists who want to cut the number of subscriptions and work faster.",
    },
    {
      pl: "Firmy prowadzące marketing in-house, które potrzebują kontroli nad pozycjami, treściami i kalendarzem publikacji.",
      en: "Companies running marketing in-house that need control over rankings, content and a publishing calendar.",
    },
    {
      pl: "Sklepy e-commerce, dla których ruch z wyszukiwarki i obecność w social media bezpośrednio przekładają się na sprzedaż.",
      en: "E-commerce stores for which search traffic and social media presence translate directly into sales.",
    },
  ],
  features: [
    {
      icon: "LayoutDashboard",
      title: {
        pl: "Panel monitoringu pozycji i widoczności",
        en: "Rank and visibility monitoring dashboard",
      },
      desc: {
        pl: "Codzienny pomiar pozycji wybranych słów kluczowych, wskaźnik widoczności w czasie i alerty o spadkach — wszystko na jednym dashboardzie.",
        en: "Daily tracking of selected keyword positions, a visibility index over time and alerts on drops — all on one dashboard.",
      },
    },
    {
      icon: "KeyRound",
      title: {
        pl: "Research słów kluczowych i analiza konkurencji",
        en: "Keyword research and competitor analysis",
      },
      desc: {
        pl: "Propozycje fraz z wolumenami i trudnością, grupowanie tematyczne oraz porównanie widoczności z konkurentami i wykrywanie luk treściowych.",
        en: "Keyword suggestions with volumes and difficulty, topic clustering, plus visibility benchmarking against competitors and content-gap detection.",
      },
    },
    {
      icon: "PenTool",
      title: {
        pl: "Generowanie i planowanie treści z AI",
        en: "AI content generation and planning",
      },
      desc: {
        pl: "Briefy SEO, propozycje nagłówków i szkice tekstów oparte na AI, a do tego kalendarz redakcyjny spinający treści na stronę i do social media.",
        en: "AI-driven SEO briefs, headline suggestions and draft copy, plus an editorial calendar linking website and social media content.",
      },
    },
    {
      icon: "CalendarClock",
      title: {
        pl: "Planer i autopublikacja w social media",
        en: "Social media scheduler and auto-publishing",
      },
      desc: {
        pl: "Kolejkowanie i automatyczna publikacja postów na Facebooku, Instagramie, LinkedIn, TikToku i w Google Business z jednego kalendarza i podglądem postów.",
        en: "Queuing and automatic publishing of posts to Facebook, Instagram, LinkedIn, TikTok and Google Business from one calendar with post previews.",
      },
    },
    {
      icon: "Eye",
      title: {
        pl: "Monitoring opinii i wzmianek o marce",
        en: "Review and brand mention monitoring",
      },
      desc: {
        pl: "Śledzenie wzmianek o marce w sieci oraz nowych opinii (m.in. Google), z powiadomieniami, aby reagować szybko i kontrolować reputację.",
        en: "Tracking brand mentions across the web and new reviews (e.g. Google), with notifications so you can respond fast and manage reputation.",
      },
    },
    {
      icon: "FileBarChart",
      title: {
        pl: "Raporty white-label i integracje danych",
        en: "White-label reports and data integrations",
      },
      desc: {
        pl: "Automatyczne raporty pod marką agencji (logo, domena) łączące dane z Google Search Console, GA4 i Meta w jeden czytelny dokument dla klienta.",
        en: "Automated reports under the agency's brand (logo, domain) combining data from Google Search Console, GA4 and Meta into one clear client-facing document.",
      },
    },
  ],
  steps: [
    {
      title: {
        pl: "Konfiguracja kont i przestrzeni klientów",
        en: "Account and client workspace setup",
      },
      desc: {
        pl: "Zakładamy konto, ustawiamy projekty/przestrzenie dla poszczególnych klientów lub marek oraz role i dostępy dla zespołu.",
        en: "We set up the account, create projects/workspaces for individual clients or brands, and configure team roles and access.",
      },
    },
    {
      title: {
        pl: "Integracje z Google i Meta",
        en: "Google and Meta integrations",
      },
      desc: {
        pl: "Podłączamy Google Search Console, GA4 oraz konta Meta (Facebook/Instagram) i pozostałe profile social media, aby zaciągnąć dane i umożliwić publikację.",
        en: "We connect Google Search Console, GA4 and Meta accounts (Facebook/Instagram) plus the remaining social media profiles to pull data and enable publishing.",
      },
    },
    {
      title: {
        pl: "Plan słów kluczowych i treści",
        en: "Keyword and content plan",
      },
      desc: {
        pl: "Wybieramy frazy do monitoringu, robimy research i analizę konkurencji oraz układamy kalendarz treści na stronę i do social media.",
        en: "We pick keywords to track, run research and competitor analysis, and build a content calendar for the website and social media.",
      },
    },
    {
      title: {
        pl: "Publikacja i monitoring",
        en: "Publishing and monitoring",
      },
      desc: {
        pl: "Posty trafiają do kolejki i publikują się automatycznie, a panel na bieżąco śledzi pozycje, widoczność, opinie i wzmianki o marce.",
        en: "Posts go into the queue and publish automatically, while the panel continuously tracks rankings, visibility, reviews and brand mentions.",
      },
    },
    {
      title: {
        pl: "Raporty i optymalizacja",
        en: "Reporting and optimization",
      },
      desc: {
        pl: "Generujemy cykliczne raporty (white-label dla agencji), wyciągamy wnioski i korygujemy słowa kluczowe oraz plan treści.",
        en: "We generate recurring reports (white-label for agencies), draw conclusions, and adjust keywords and the content plan.",
      },
    },
  ],
  packages: [
    {
      name: { pl: "Solo", en: "Solo" },
      priceFrom: "149",
      period: { pl: "/mc", en: "/mo" },
      features: [
        {
          pl: "1 projekt, do 100 monitorowanych słów kluczowych",
          en: "1 project, up to 100 tracked keywords",
        },
        {
          pl: "Research słów kluczowych i audyt techniczny strony",
          en: "Keyword research and technical site audit",
        },
        {
          pl: "Planer i autopublikacja: do 3 profili social media",
          en: "Scheduler and auto-publishing: up to 3 social media profiles",
        },
        {
          pl: "Integracje Google Search Console i GA4",
          en: "Google Search Console and GA4 integrations",
        },
        {
          pl: "Generator treści AI (limit miesięczny)",
          en: "AI content generator (monthly limit)",
        },
      ],
    },
    {
      name: { pl: "Agencja", en: "Agency" },
      priceFrom: "399",
      period: { pl: "/mc", en: "/mo" },
      highlight: true,
      features: [
        {
          pl: "Do 10 projektów/klientów i 1000 słów kluczowych",
          en: "Up to 10 projects/clients and 1,000 keywords",
        },
        {
          pl: "Analiza konkurencji i wykrywanie luk treściowych",
          en: "Competitor analysis and content-gap detection",
        },
        {
          pl: "Planer i autopublikacja: do 15 profili social media",
          en: "Scheduler and auto-publishing: up to 15 social media profiles",
        },
        {
          pl: "Monitoring opinii i wzmianek o marce",
          en: "Review and brand mention monitoring",
        },
        {
          pl: "Raporty dla klientów oraz role i dostępy zespołu",
          en: "Client reports plus team roles and access",
        },
        {
          pl: "Integracje Google Search Console, GA4 i Meta",
          en: "Google Search Console, GA4 and Meta integrations",
        },
      ],
    },
    {
      name: { pl: "Agencja Pro / White-label", en: "Agency Pro / White-label" },
      priceFrom: "899",
      period: { pl: "/mc", en: "/mo" },
      features: [
        {
          pl: "Bez limitu projektów i rozszerzona pula słów kluczowych",
          en: "Unlimited projects and an extended keyword pool",
        },
        {
          pl: "Pełny white-label: własne logo, domena i branding raportów",
          en: "Full white-label: own logo, domain and report branding",
        },
        {
          pl: "Autopublikacja na wszystkich obsługiwanych kanałach social media",
          en: "Auto-publishing across all supported social media channels",
        },
        {
          pl: "Raporty automatyczne z harmonogramem i dostępem klienta",
          en: "Automated scheduled reports with client access",
        },
        {
          pl: "Wyższe limity AI i priorytetowe wsparcie wdrożeniowe",
          en: "Higher AI limits and priority onboarding support",
        },
        {
          pl: "Dostęp do API i integracje na zamówienie (np. n8n)",
          en: "API access and custom integrations (e.g. n8n)",
        },
      ],
    },
  ],
  faq: [
    {
      q: {
        pl: "Czy narzędzie obsługuje zarówno SEO, jak i social media?",
        en: "Does the tool cover both SEO and social media?",
      },
      a: {
        pl: "Tak. To jeden panel łączący moduły SEO (monitoring pozycji, research słów kluczowych, audyt, analiza konkurencji) oraz social media (planer, autopublikacja, monitoring wzmianek). Nie musisz utrzymywać osobnych subskrypcji do każdego obszaru.",
        en: "Yes. It is one panel combining SEO modules (rank tracking, keyword research, audits, competitor analysis) and social media modules (scheduler, auto-publishing, mention monitoring). You don't need separate subscriptions for each area.",
      },
    },
    {
      q: {
        pl: "Które kanały social media są wspierane przy autopublikacji?",
        en: "Which social media channels are supported for auto-publishing?",
      },
      a: {
        pl: "Obsługujemy Facebook, Instagram, LinkedIn, TikTok oraz Google Business. Posty planujesz w jednym kalendarzu z podglądem, a system publikuje je automatycznie o ustalonej porze.",
        en: "We support Facebook, Instagram, LinkedIn, TikTok and Google Business. You plan posts in one calendar with previews, and the system publishes them automatically at the scheduled time.",
      },
    },
    {
      q: {
        pl: "Na czym polega tryb white-label dla agencji?",
        en: "What does the white-label mode for agencies involve?",
      },
      a: {
        pl: "W trybie white-label panel i raporty występują pod marką Twojej agencji — własne logo, kolory i domena. Klient widzi spójny, firmowy interfejs i raporty, bez nazwy dostawcy narzędzia.",
        en: "In white-label mode the panel and reports carry your agency's brand — your own logo, colors and domain. The client sees a consistent, branded interface and reports, without the tool provider's name.",
      },
    },
    {
      q: {
        pl: "Jakie integracje danych są dostępne?",
        en: "Which data integrations are available?",
      },
      a: {
        pl: "Standardowo podłączamy Google Search Console i GA4 (dane o ruchu i frazach), a w wyższych pakietach również Meta dla Facebooka i Instagrama. W pakiecie Agencja Pro dostępny jest też dostęp do API i integracje na zamówienie, np. z n8n.",
        en: "By default we connect Google Search Console and GA4 (traffic and query data), and in higher plans also Meta for Facebook and Instagram. The Agency Pro plan additionally offers API access and custom integrations, for example with n8n.",
      },
    },
    {
      q: {
        pl: "Czy z narzędzia może korzystać firma bez agencji i bez wiedzy technicznej?",
        en: "Can a company use the tool without an agency and without technical knowledge?",
      },
      a: {
        pl: "Tak. Poza trybem white-label dla agencji dostępny jest tryb self-service dla firm prowadzących marketing samodzielnie. Konfigurację kont i integracji wykonujemy podczas wdrożenia, a codzienna obsługa — monitoring, planowanie i publikacja — odbywa się w prostym interfejsie.",
        en: "Yes. Besides the white-label mode for agencies, there is a self-service mode for companies running marketing on their own. We handle account and integration setup during onboarding, and day-to-day work — monitoring, scheduling and publishing — happens in a simple interface.",
      },
    },
  ],
};
