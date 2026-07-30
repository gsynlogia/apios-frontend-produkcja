import type { Offer } from "../types";

export const offerStronyInternetowe: Offer = {
  slug: "strony-internetowe",
  icon: "MonitorSmartphone",
  number: "02",
  accent: "primary",
  title: {
    pl: "Strony internetowe",
    en: "Websites & Web Apps",
  },
  tagline: {
    pl: "Szybkie, sprzedające strony i aplikacje — gotowe pod SEO od pierwszego dnia",
    en: "Fast, conversion-focused sites and apps — SEO-ready from day one",
  },
  shortDescription: {
    pl: "Projektujemy i budujemy strony firmowe, landing page, sklepy i aplikacje webowe. Lekki, nowoczesny kod (Next.js, React), 100/100 w Lighthouse, pełne RWD i fundament SEO wbudowany od startu — bez wtyczkowego balastu.",
    en: "We design and build company sites, landing pages, stores and web apps. Lightweight modern code (Next.js, React), 100/100 in Lighthouse, full responsiveness and an SEO foundation baked in from the start — no plugin bloat.",
  },
  intro: {
    pl: "Strona to nie wizytówka „na pokaz”, lecz narzędzie, które ma przynosić zapytania i sprzedaż. Budujemy ją tak, jak budujemy własne produkty: na szybkim, czystym kodzie, z myślą o Core Web Vitals, dostępności i SEO od pierwszego commitu. Dostajesz projekt dopasowany do marki, treści gotowe pod wyszukiwarki i wydajność, która realnie wpływa na pozycje i konwersję. Od prostego landing page, przez stronę firmową i sklep, po aplikację webową na zamówienie — z opieką i rozwojem po wdrożeniu.",
    en: "A website is not a decorative business card — it is a tool meant to generate inquiries and sales. We build it the way we build our own products: on fast, clean code, with Core Web Vitals, accessibility and SEO in mind from the first commit. You get a design matched to your brand, content ready for search engines and performance that genuinely affects rankings and conversion. From a simple landing page, through a company site and store, to a custom web app — with care and ongoing development after launch.",
  },
  metaTitle: {
    pl: "Strony internetowe i aplikacje webowe — szybkie, SEO-ready | APIOS",
    en: "Websites & web apps — fast, SEO-ready, built to convert | APIOS",
  },
  metaDesc: {
    pl: "Projektowanie i tworzenie stron firmowych, landing page, sklepów i aplikacji webowych. Next.js/React, Lighthouse 100/100, pełne RWD, SEO i wydajność wbudowane od startu. Sprawdź pakiety APIOS.",
    en: "Design and development of company sites, landing pages, stores and web apps. Next.js/React, Lighthouse 100/100, full RWD, SEO and performance built in. Explore APIOS packages.",
  },
  forWhom: [
    {
      pl: "Firmy, które potrzebują nowoczesnej strony firmowej lub landing page nastawionego na pozyskiwanie klientów.",
      en: "Companies that need a modern company site or a lead-focused landing page.",
    },
    {
      pl: "Sklepy i firmy usługowe chcące sprzedawać online bez ciężkiego, wolnego systemu.",
      en: "Stores and service businesses that want to sell online without a heavy, slow platform.",
    },
    {
      pl: "Startupy i firmy SaaS potrzebujące aplikacji webowej, panelu lub MVP na zamówienie.",
      en: "Startups and SaaS companies needing a custom web app, dashboard or MVP.",
    },
    {
      pl: "Firmy z wolną lub przestarzałą stroną, które chcą migracji na szybki, bezpieczny stack.",
      en: "Businesses with a slow or outdated site looking to migrate to a fast, secure stack.",
    },
  ],
  features: [
    {
      icon: "PenTool",
      title: { pl: "Projekt dopasowany do marki", en: "Brand-matched design" },
      desc: {
        pl: "Indywidualny projekt UI/UX zamiast gotowego szablonu — czytelny, spójny z identyfikacją i nastawiony na konwersję.",
        en: "A custom UI/UX design instead of an off-the-shelf template — clear, consistent with your brand and built for conversion.",
      },
    },
    {
      icon: "Gauge",
      title: { pl: "Wydajność 100/100", en: "100/100 performance" },
      desc: {
        pl: "Lekki kod, optymalizacja obrazów i Core Web Vitals — strona ładuje się błyskawicznie, co poprawia SEO i ogranicza porzucenia.",
        en: "Lightweight code, image optimization and Core Web Vitals — the site loads instantly, improving SEO and reducing bounce.",
      },
    },
    {
      icon: "Smartphone",
      title: { pl: "Pełne RWD", en: "Fully responsive" },
      desc: {
        pl: "Każdy widok dopracowany na telefon, tablet i desktop — bo większość ruchu lokalnego pochodzi z urządzeń mobilnych.",
        en: "Every view refined for phone, tablet and desktop — because most local traffic comes from mobile devices.",
      },
    },
    {
      icon: "Search",
      title: { pl: "SEO od fundamentów", en: "SEO from the ground up" },
      desc: {
        pl: "Czysta struktura, dane strukturalne, meta tagi i semantyka wbudowane od startu — strona jest gotowa do pozycjonowania.",
        en: "Clean structure, structured data, meta tags and semantics built in from the start — the site is ready to rank.",
      },
    },
    {
      icon: "ShoppingCart",
      title: { pl: "Sklepy i płatności", en: "Stores & payments" },
      desc: {
        pl: "Wdrażamy sprzedaż online z integracją płatności i wysyłki — wydajnie, bez przeciążonych wtyczkami systemów.",
        en: "We implement online sales with payment and shipping integrations — efficiently, without plugin-heavy platforms.",
      },
    },
    {
      icon: "LifeBuoy",
      title: { pl: "Opieka i rozwój", en: "Care & development" },
      desc: {
        pl: "Hosting, aktualizacje, kopie zapasowe i dalszy rozwój — strona zostaje pod opieką, a nie „na gwarancji do pierwszej awarii”.",
        en: "Hosting, updates, backups and ongoing development — your site stays maintained, not left to fend for itself.",
      },
    },
  ],
  steps: [
    {
      title: { pl: "Discovery i zakres", en: "Discovery & scope" },
      desc: {
        pl: "Ustalamy cele, grupę odbiorców i zakres. Zbieramy treści, referencje i wymagania techniczne.",
        en: "We define goals, audience and scope. We gather content, references and technical requirements.",
      },
    },
    {
      title: { pl: "Projekt UI/UX", en: "UI/UX design" },
      desc: {
        pl: "Tworzymy makiety i projekt graficzny dopasowany do marki, akceptowany przed rozpoczęciem kodowania.",
        en: "We create wireframes and a brand-matched visual design, approved before development begins.",
      },
    },
    {
      title: { pl: "Budowa", en: "Build" },
      desc: {
        pl: "Kodujemy na nowoczesnym stacku (Next.js/React), dbając o wydajność, dostępność i SEO na każdym etapie.",
        en: "We build on a modern stack (Next.js/React), caring for performance, accessibility and SEO at every step.",
      },
    },
    {
      title: { pl: "Testy i wdrożenie", en: "Testing & launch" },
      desc: {
        pl: "Testujemy na urządzeniach, sprawdzamy Lighthouse i uruchamiamy stronę na bezpiecznym, szybkim hostingu.",
        en: "We test across devices, verify Lighthouse and launch the site on secure, fast hosting.",
      },
    },
    {
      title: { pl: "Opieka i optymalizacja", en: "Care & optimization" },
      desc: {
        pl: "Monitorujemy, aktualizujemy i rozwijamy stronę, a dane analityczne zamieniamy na kolejne usprawnienia.",
        en: "We monitor, update and grow the site, turning analytics data into further improvements.",
      },
    },
  ],
  packages: [
    {
      name: { pl: "Landing / Wizytówka", en: "Landing / One-pager" },
      priceFrom: "2 500",
      period: { pl: "jednorazowo", en: "one-time" },
      features: [
        { pl: "Projekt dopasowany do marki (do 5 sekcji)", en: "Brand-matched design (up to 5 sections)" },
        { pl: "Pełne RWD i Lighthouse 100/100", en: "Full RWD and Lighthouse 100/100" },
        { pl: "Formularz kontaktowy i podstawowe SEO", en: "Contact form and basic SEO" },
        { pl: "Wdrożenie na szybkim hostingu", en: "Deployment on fast hosting" },
        { pl: "Szkolenie z edycji treści", en: "Content editing training" },
      ],
    },
    {
      name: { pl: "Strona firmowa", en: "Company website" },
      priceFrom: "5 900",
      period: { pl: "jednorazowo", en: "one-time" },
      highlight: true,
      features: [
        { pl: "Indywidualny projekt UI/UX (do ~10 podstron)", en: "Custom UI/UX design (up to ~10 pages)" },
        { pl: "Panel do samodzielnej edycji treści (CMS)", en: "Self-service content editing panel (CMS)" },
        { pl: "Pełne SEO techniczne i dane strukturalne", en: "Full technical SEO and structured data" },
        { pl: "Blog / aktualności i wielojęzyczność (opcja)", en: "Blog / news and multilingual support (optional)" },
        { pl: "3 miesiące opieki w cenie", en: "3 months of care included" },
      ],
    },
    {
      name: { pl: "Sklep / Aplikacja", en: "Store / Web app" },
      priceFrom: "12 000",
      period: { pl: "wycena indywidualna", en: "custom quote" },
      features: [
        { pl: "Sklep online lub aplikacja webowa na zamówienie", en: "Online store or custom web app" },
        { pl: "Integracje: płatności, wysyłka, API, CRM", en: "Integrations: payments, shipping, API, CRM" },
        { pl: "Panel administracyjny i role użytkowników", en: "Admin panel and user roles" },
        { pl: "Architektura skalowalna i bezpieczna", en: "Scalable, secure architecture" },
        { pl: "Stała opieka, SLA i rozwój etapami", en: "Ongoing care, SLA and phased development" },
      ],
    },
  ],
  faq: [
    {
      q: { pl: "Na czym budujecie strony — WordPress czy własny kod?", en: "What do you build on — WordPress or custom code?" },
      a: {
        pl: "Domyślnie budujemy na nowoczesnym stacku (Next.js/React), co daje najwyższą wydajność, bezpieczeństwo i wyniki Lighthouse. WordPress proponujemy tam, gdzie klient potrzebuje samodzielnej, częstej edycji rozbudowanych treści — wtedy dbamy o lekką, zoptymalizowaną konfigurację bez zbędnych wtyczek.",
        en: "By default we build on a modern stack (Next.js/React) for the highest performance, security and Lighthouse scores. We propose WordPress where a client needs frequent self-service editing of extensive content — and then we keep it lightweight and optimized, without unnecessary plugins.",
      },
    },
    {
      q: { pl: "Ile trwa realizacja strony?", en: "How long does a website take?" },
      a: {
        pl: "Landing page powstaje zwykle w 1–2 tygodnie, strona firmowa w 3–6 tygodni, a sklep lub aplikacja webowa w 6–12 tygodni — zależnie od zakresu, liczby integracji i tempa dostarczania treści. Harmonogram ustalamy na etapie discovery.",
        en: "A landing page usually takes 1–2 weeks, a company site 3–6 weeks, and a store or web app 6–12 weeks — depending on scope, the number of integrations and how quickly content is delivered. We set the timeline during discovery.",
      },
    },
    {
      q: { pl: "Czy strona będzie gotowa pod pozycjonowanie?", en: "Will the site be ready for SEO?" },
      a: {
        pl: "Tak — to nasza przewaga. SEO techniczne (struktura, dane strukturalne, wydajność, semantyka) wbudowujemy od startu, więc strona startuje z mocnym fundamentem. Możemy też od razu połączyć projekt z naszą stałą obsługą SEO i katalogami firm.",
        en: "Yes — that is our edge. Technical SEO (structure, structured data, performance, semantics) is built in from the start, so the site launches with a strong foundation. We can also connect the project directly with our ongoing SEO service and business directories.",
      },
    },
    {
      q: { pl: "Co po wdrożeniu — zostaję sam ze stroną?", en: "What happens after launch — am I on my own?" },
      a: {
        pl: "Nie. Oferujemy opiekę: hosting, aktualizacje, kopie zapasowe, monitoring i dalszy rozwój. Możesz też samodzielnie edytować treści w panelu, a większe zmiany zlecać nam w miarę potrzeb.",
        en: "No. We offer care: hosting, updates, backups, monitoring and further development. You can also edit content yourself in the panel and commission larger changes from us as needed.",
      },
    },
  ],
};
