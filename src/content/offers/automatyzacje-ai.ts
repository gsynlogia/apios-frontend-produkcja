import type { Offer } from "../types";

export const offerAutomatyzacjeAi: Offer = {
  slug: "automatyzacje-ai",
  icon: "Workflow",
  number: "04",
  accent: "accent",
  title: {
    pl: "Automatyzacje AI",
    en: "AI Automation",
  },
  tagline: {
    pl: "Oddaj powtarzalną pracę procesom, które działają same — 24/7.",
    en: "Hand off repetitive work to processes that run themselves — 24/7.",
  },
  shortDescription: {
    pl: "Automatyzujemy powtarzalne procesy biznesowe z użyciem modeli AI i n8n: obieg dokumentów, obsługę maili, lead routing, generowanie ofert i integracje między Twoimi systemami.",
    en: "We automate repetitive business processes with AI models and n8n: document workflows, email handling, lead routing, offer generation and integrations across your systems.",
  },
  intro: {
    pl: "Większość firm traci dziesiątki godzin tygodniowo na czynnościach, które komputer wykona szybciej i bez błędów: przepisywanie danych z faktur, segregowanie maili, odpowiadanie na typowe zapytania, przygotowywanie ofert i raportów. Budujemy automatyzacje na bazie n8n i modeli LLM, które wpinają się w Twoje istniejące narzędzia (CRM, ERP, pocztę, arkusze, API) i wykonują te procesy za Ciebie. Tam, gdzie liczy się odpowiedzialność, zostawiamy człowieka w pętli decyzyjnej (human-in-the-loop), a dane przetwarzamy zgodnie z zasadami bezpieczeństwa, które ustalamy z Tobą przed wdrożeniem.",
    en: "Most companies lose dozens of hours a week on tasks a computer does faster and without mistakes: re-keying data from invoices, sorting emails, answering routine inquiries, preparing offers and reports. We build automations on top of n8n and LLM models that plug into your existing tools (CRM, ERP, email, spreadsheets, APIs) and run those processes for you. Where accountability matters, we keep a person in the decision loop (human-in-the-loop), and we process data according to security rules agreed with you before deployment.",
  },
  metaTitle: {
    pl: "Automatyzacje AI procesów biznesowych — APIOS",
    en: "AI Business Process Automation — APIOS",
  },
  metaDesc: {
    pl: "Automatyzacja powtarzalnych procesów z AI i n8n: dokumenty, faktury, maile, lead routing, integracje CRM/ERP, RAG na dokumentach firmy. Wdrożenie z human-in-the-loop i bezpieczeństwem danych.",
    en: "Repetitive process automation with AI and n8n: documents, invoices, email, lead routing, CRM/ERP integrations, RAG over company documents. Deployed with human-in-the-loop and data security.",
  },
  forWhom: [
    {
      pl: "Firmy usługowe, które obsługują dużo zapytań, ofert i powtarzalnej korespondencji.",
      en: "Service companies handling high volumes of inquiries, offers and repetitive correspondence.",
    },
    {
      pl: "Sklepy e-commerce automatyzujące obsługę zamówień, zwrotów i zapytań klientów.",
      en: "E-commerce stores automating order handling, returns and customer inquiries.",
    },
    {
      pl: "Działy administracji i back-office tonące w dokumentach, danych i przepisywaniu informacji.",
      en: "Administration and back-office teams drowning in documents, data and manual data entry.",
    },
    {
      pl: "Biura księgowe i kancelarie przetwarzające faktury, umowy i dokumenty na masową skalę.",
      en: "Accounting firms and law offices processing invoices, contracts and documents at scale.",
    },
  ],
  features: [
    {
      icon: "Workflow",
      title: {
        pl: "Automatyzacja procesów",
        en: "Process automation",
      },
      desc: {
        pl: "Budujemy przepływy w n8n, które łączą wyzwalacze, warunki i działania — od przyjęcia zgłoszenia po finalny rezultat, bez ręcznych kroków pośrednich.",
        en: "We build n8n workflows that connect triggers, conditions and actions — from intake to final result, without manual steps in between.",
      },
    },
    {
      icon: "FileStack",
      title: {
        pl: "Przetwarzanie dokumentów i faktur",
        en: "Document & invoice processing",
      },
      desc: {
        pl: "Modele LLM odczytują, klasyfikują i wyciągają dane z faktur, umów i e-maili, przenosząc je wprost do systemów księgowych, arkuszy lub CRM.",
        en: "LLM models read, classify and extract data from invoices, contracts and emails, pushing it straight into accounting systems, spreadsheets or CRM.",
      },
    },
    {
      icon: "Mail",
      title: {
        pl: "Obsługa maili i lead routing",
        en: "Email handling & lead routing",
      },
      desc: {
        pl: "Automaty segregują skrzynkę, rozpoznają intencję wiadomości, przydzielają leady do właściwych osób i przygotowują wstępne odpowiedzi do akceptacji.",
        en: "Automations triage the inbox, detect message intent, route leads to the right people and draft initial replies for approval.",
      },
    },
    {
      icon: "Brain",
      title: {
        pl: "RAG na dokumentach firmy",
        en: "RAG over company documents",
      },
      desc: {
        pl: "Łączymy modele AI z Twoją bazą wiedzy (procedury, oferty, dokumentacja), aby odpowiedzi i generowane treści opierały się na faktach z Twojej firmy.",
        en: "We connect AI models to your knowledge base (procedures, offers, documentation) so answers and generated content are grounded in your company's facts.",
      },
    },
    {
      icon: "Plug",
      title: {
        pl: "Integracje systemów",
        en: "System integrations",
      },
      desc: {
        pl: "Spinamy CRM, ERP, pocztę, arkusze i dowolne API w jeden spójny przepływ danych — koniec z ręcznym przepisywaniem między aplikacjami.",
        en: "We connect CRM, ERP, email, spreadsheets and any API into one coherent data flow — no more manual copying between apps.",
      },
    },
    {
      icon: "ShieldCheck",
      title: {
        pl: "Human-in-the-loop i bezpieczeństwo",
        en: "Human-in-the-loop & security",
      },
      desc: {
        pl: "Przy decyzjach o wysokiej wadze człowiek zatwierdza wynik, a dane przetwarzamy zgodnie z ustalonymi zasadami dostępu, szyfrowania i retencji.",
        en: "For high-stakes decisions a person approves the outcome, and we process data under agreed rules for access, encryption and retention.",
      },
    },
  ],
  steps: [
    {
      title: {
        pl: "Mapowanie procesu",
        en: "Process mapping",
      },
      desc: {
        pl: "Rozkładamy wybrany proces na kroki, dane wejściowe i wyjściowe oraz punkty decyzyjne. Wskazujemy, co realnie da się zautomatyzować i jaki to przyniesie efekt.",
        en: "We break the chosen process into steps, inputs, outputs and decision points. We identify what can realistically be automated and the impact it will bring.",
      },
    },
    {
      title: {
        pl: "Projekt automatyzacji",
        en: "Automation design",
      },
      desc: {
        pl: "Projektujemy przepływ w n8n, dobieramy modele AI do klasyfikacji, ekstrakcji i streszczeń oraz ustalamy, gdzie potrzebna jest akceptacja człowieka.",
        en: "We design the n8n workflow, select AI models for classification, extraction and summarization, and define where human approval is required.",
      },
    },
    {
      title: {
        pl: "Wdrożenie i integracje",
        en: "Deployment & integrations",
      },
      desc: {
        pl: "Wdrażamy automatyzację i integrujemy ją z Twoimi systemami — CRM, ERP, pocztą, arkuszami i API — konfigurując dostępy oraz reguły bezpieczeństwa danych.",
        en: "We deploy the automation and integrate it with your systems — CRM, ERP, email, spreadsheets and APIs — configuring access and data security rules.",
      },
    },
    {
      title: {
        pl: "Testy i human-in-the-loop",
        en: "Testing & human-in-the-loop",
      },
      desc: {
        pl: "Testujemy proces na realnych danych, kalibrujemy modele i ustawiamy punkty kontrolne, w których człowiek zatwierdza wyniki, zanim wszystko ruszy produkcyjnie.",
        en: "We test the process on real data, calibrate the models and set checkpoints where a person approves results before it goes fully live.",
      },
    },
    {
      title: {
        pl: "Utrzymanie i rozwój",
        en: "Maintenance & growth",
      },
      desc: {
        pl: "Monitorujemy działanie, reagujemy na zmiany w systemach zewnętrznych i rozwijamy automatyzacje o kolejne procesy w miarę rosnących potrzeb.",
        en: "We monitor operation, react to changes in external systems and extend the automations to new processes as your needs grow.",
      },
    },
  ],
  packages: [
    {
      name: {
        pl: "Audyt procesów",
        en: "Process audit",
      },
      priceFrom: "1 900",
      period: {
        pl: "jednorazowo",
        en: "one-time",
      },
      features: [
        {
          pl: "Warsztat i mapowanie procesów kandydujących do automatyzacji",
          en: "Workshop and mapping of processes that are candidates for automation",
        },
        {
          pl: "Ocena potencjału oszczędności czasu i szacowany ROI",
          en: "Assessment of time-saving potential and estimated ROI",
        },
        {
          pl: "Rekomendacje technologiczne i lista integracji",
          en: "Technology recommendations and a list of required integrations",
        },
        {
          pl: "Plan wdrożenia z priorytetami i kosztorysem",
          en: "Implementation roadmap with priorities and a cost estimate",
        },
      ],
    },
    {
      name: {
        pl: "Automatyzacja",
        en: "Automation build",
      },
      priceFrom: "4 500",
      period: {
        pl: "za proces",
        en: "per process",
      },
      features: [
        {
          pl: "Wdrożenie jednego procesu end-to-end w n8n",
          en: "End-to-end implementation of one process in n8n",
        },
        {
          pl: "Integracja z Twoimi systemami (CRM, ERP, poczta, arkusze, API)",
          en: "Integration with your systems (CRM, ERP, email, spreadsheets, APIs)",
        },
        {
          pl: "Modele AI do klasyfikacji, ekstrakcji i generowania treści",
          en: "AI models for classification, extraction and content generation",
        },
        {
          pl: "Punkty human-in-the-loop i konfiguracja bezpieczeństwa danych",
          en: "Human-in-the-loop checkpoints and data security configuration",
        },
        {
          pl: "Testy na realnych danych oraz dokumentacja i przeszkolenie zespołu",
          en: "Testing on real data plus documentation and team onboarding",
        },
      ],
    },
    {
      name: {
        pl: "Pakiet ciągły / SLA",
        en: "Ongoing / SLA plan",
      },
      priceFrom: "1 500",
      period: {
        pl: "miesięcznie",
        en: "per month",
      },
      features: [
        {
          pl: "Monitoring działania automatyzacji i gwarantowany czas reakcji",
          en: "Automation monitoring with a guaranteed response time",
        },
        {
          pl: "Bieżące poprawki i dostosowania do zmian w systemach zewnętrznych",
          en: "Ongoing fixes and adjustments to changes in external systems",
        },
        {
          pl: "Pula godzin na rozwój nowych przepływów i ulepszeń",
          en: "A pool of hours for developing new flows and improvements",
        },
        {
          pl: "Miesięczne raporty z efektów i oszczędności",
          en: "Monthly reports on outcomes and savings",
        },
      ],
      highlight: true,
    },
  ],
  faq: [
    {
      q: {
        pl: "Czy moje dane są bezpieczne podczas automatyzacji?",
        en: "Is my data safe during automation?",
      },
      a: {
        pl: "Przed wdrożeniem ustalamy zasady przetwarzania: kto i co ma dostęp do danych, gdzie są przechowywane, jak są szyfrowane i jak długo przechowywane. Możemy korzystać z modeli, które nie uczą się na Twoich danych, a wrażliwe procesy uruchamiać w środowisku pod Twoją kontrolą. Punkty human-in-the-loop dodatkowo zapewniają nadzór nad krytycznymi decyzjami.",
        en: "Before deployment we define processing rules: who and what can access the data, where it is stored, how it is encrypted and for how long it is retained. We can use models that do not train on your data, and run sensitive processes in an environment under your control. Human-in-the-loop checkpoints add oversight over critical decisions.",
      },
    },
    {
      q: {
        pl: "Ile trwa wdrożenie automatyzacji?",
        en: "How long does an automation take to deploy?",
      },
      a: {
        pl: "Pojedynczy, dobrze zmapowany proces wdrażamy zwykle w 2–4 tygodnie — od projektu, przez integracje, po testy na realnych danych. Bardziej złożone procesy z wieloma integracjami i regułami decyzyjnymi mogą zająć dłużej; dokładny harmonogram podajemy po audycie procesów.",
        en: "A single, well-mapped process typically takes 2–4 weeks to deploy — from design through integrations to testing on real data. More complex processes with many integrations and decision rules can take longer; we provide an exact timeline after the process audit.",
      },
    },
    {
      q: {
        pl: "Jak szybko zwróci się inwestycja (ROI)?",
        en: "How quickly does the investment pay off (ROI)?",
      },
      a: {
        pl: "ROI liczymy konkretnie: ile godzin tygodniowo pochłania dziś proces i ile z tego eliminuje automatyzacja. Przy procesach, które zajmują kilka–kilkanaście godzin tygodniowo, wdrożenie zwraca się zwykle w kilka miesięcy. Szacunek oszczędności podajemy już na etapie audytu, zanim podejmiesz decyzję.",
        en: "We calculate ROI concretely: how many hours a week the process consumes today and how much of that the automation removes. For processes that take several to a dozen-plus hours a week, the implementation usually pays off within a few months. We provide a savings estimate during the audit, before you decide.",
      },
    },
    {
      q: {
        pl: "Czy automatyzacja zintegruje się z systemami, których już używamy?",
        en: "Will the automation integrate with the systems we already use?",
      },
      a: {
        pl: "Tak. n8n łączy się z setkami popularnych narzędzi (CRM, ERP, poczta, arkusze, komunikatory), a tam, gdzie istnieje API, możemy zbudować integrację indywidualnie. Nie wymagamy wymiany Twoich systemów — automatyzacja działa na tym, czego już używasz.",
        en: "Yes. n8n connects to hundreds of popular tools (CRM, ERP, email, spreadsheets, messengers), and wherever an API exists we can build a custom integration. We do not require replacing your systems — the automation works on top of what you already use.",
      },
    },
    {
      q: {
        pl: "Czy AI może podejmować decyzje samodzielnie, bez nadzoru?",
        en: "Can the AI make decisions on its own, without supervision?",
      },
      a: {
        pl: "Decydujesz Ty. Proste, niskoryzykowne kroki mogą działać w pełni automatycznie, a przy decyzjach o większej wadze (np. wysyłka oferty, zatwierdzenie płatności, odpowiedź do klienta) ustawiamy punkt human-in-the-loop, w którym człowiek akceptuje wynik. Granicę autonomii ustalamy wspólnie podczas projektu automatyzacji.",
        en: "You decide. Simple, low-risk steps can run fully automatically, while for higher-stakes decisions (e.g. sending an offer, approving a payment, replying to a customer) we add a human-in-the-loop checkpoint where a person approves the outcome. We set the boundary of autonomy together during the automation design.",
      },
    },
  ],
};
