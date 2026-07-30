import type { Offer } from "../types";

export const offerAgenciAiN8n: Offer = {
  slug: "agenci-ai-n8n",
  icon: "Bot",
  number: "05",
  accent: "primary",

  title: {
    pl: "Agenci AI z n8n",
    en: "AI Agents with n8n",
  },
  tagline: {
    pl: "Agenci AI, którzy realnie pracują w Twoich procesach — zbudowani na n8n, z pełną kontrolą nad danymi.",
    en: "AI agents that actually do the work in your processes — built on n8n, with full control over your data.",
  },
  shortDescription: {
    pl: "Projektujemy i wdrażamy agentów AI na platformie n8n: obsługa klienta, kwalifikacja leadów, asystenci wewnętrzni z wiedzą firmy. Self-hosting lub chmura, integracje z Twoimi systemami, monitoring i utrzymanie.",
    en: "We design and deploy AI agents on the n8n platform: customer support, lead qualification, internal assistants with your company knowledge. Self-hosting or cloud, integrations with your systems, monitoring and maintenance.",
  },
  intro: {
    pl: "Agent AI to coś więcej niż chatbot — to workflow, który potrafi rozumować, sięgać po narzędzia (tools), odpytywać API, czytać Twoją bazę wiedzy i podejmować decyzje krok po kroku. Budujemy takich agentów na n8n, ponieważ daje przejrzysty, wizualny przepływ (nodes), pełną kontrolę nad danymi przy self-hostingu oraz brak vendor lock-in. Łączymy agentów z modelami OpenAI, Anthropic lub lokalnymi, integrujemy z CRM, Slackiem, WhatsApp i e-mailem, a następnie hostujemy i utrzymujemy całość z monitoringiem i logowaniem. Zaczynamy od konkretnego use-case i mierzalnego efektu, a nie od demonstracji technologii.",
    en: "An AI agent is more than a chatbot — it is a workflow that can reason, reach for tools, call APIs, read your knowledge base and make decisions step by step. We build these agents on n8n because it gives a clear, visual flow (nodes), full control over data when self-hosted, and no vendor lock-in. We connect agents to OpenAI, Anthropic or local models, integrate them with your CRM, Slack, WhatsApp and email, and then host and maintain everything with monitoring and logging. We start from a concrete use case and a measurable outcome, not from a technology demo.",
  },
  metaTitle: {
    pl: "Agenci AI z n8n — budowa i wdrożenie agentów AI | APIOS",
    en: "AI Agents with n8n — building and deploying AI agents | APIOS",
  },
  metaDesc: {
    pl: "Budowa agentów AI na n8n: obsługa klienta, kwalifikacja leadów, asystenci RAG. Integracje z CRM, Slack, WhatsApp i e-mail, self-hosting, monitoring i utrzymanie. APIOS.",
    en: "Building AI agents on n8n: customer support, lead qualification, RAG assistants. Integrations with CRM, Slack, WhatsApp and email, self-hosting, monitoring and maintenance. APIOS.",
  },

  forWhom: [
    {
      pl: "Firmy, które chcą mieć własnych agentów AI dopasowanych do swoich procesów, a nie gotowe pudełko bez kontroli nad logiką.",
      en: "Companies that want their own AI agents tailored to their processes, not an off-the-shelf box with no control over the logic.",
    },
    {
      pl: "Zespoły obsługi klienta przeciążone powtarzalnymi zapytaniami, które chcą odciążyć pierwszą linię bez utraty jakości.",
      en: "Customer support teams overwhelmed by repetitive questions, looking to offload the first line without losing quality.",
    },
    {
      pl: "Zespoły sprzedaży i SDR potrzebujące automatycznej kwalifikacji oraz wstępnej obsługi leadów 24/7.",
      en: "Sales and SDR teams needing automated qualification and round-the-clock first-touch handling of leads.",
    },
    {
      pl: "Organizacje z wrażliwymi danymi, które wolą self-hosting i pełną kontrolę nad tym, gdzie trafiają informacje.",
      en: "Organizations with sensitive data that prefer self-hosting and full control over where their information goes.",
    },
  ],

  features: [
    {
      icon: "Bot",
      title: {
        pl: "Agenci z realnymi narzędziami",
        en: "Agents with real tools",
      },
      desc: {
        pl: "Agenci nie tylko odpowiadają — wywołują narzędzia (tools): odpytują API, tworzą rekordy w CRM, wysyłają wiadomości i wykonują konkretne akcje w Twoich systemach.",
        en: "Agents don't just answer — they call tools: query APIs, create CRM records, send messages and perform concrete actions in your systems.",
      },
    },
    {
      icon: "Workflow",
      title: {
        pl: "Workflow agentowe w n8n",
        en: "Agentic workflows in n8n",
      },
      desc: {
        pl: "Logikę agenta budujemy jako przejrzysty, wizualny przepływ z nodes. Łatwo go rozwijać, audytować i zmieniać bez przepisywania całego kodu od zera.",
        en: "We build the agent's logic as a clear, visual flow of nodes. It is easy to extend, audit and change without rewriting everything from scratch.",
      },
    },
    {
      icon: "BrainCircuit",
      title: {
        pl: "Wiedza firmy (RAG)",
        en: "Company knowledge (RAG)",
      },
      desc: {
        pl: "Asystenci wewnętrzni odpowiadają na bazie Twojej dokumentacji, procedur i bazy wiedzy — z odwołaniem do źródeł, zamiast zmyślać.",
        en: "Internal assistants answer based on your documentation, procedures and knowledge base — citing sources instead of making things up.",
      },
    },
    {
      icon: "Plug",
      title: {
        pl: "Integracje z Twoimi systemami",
        en: "Integrations with your systems",
      },
      desc: {
        pl: "Łączymy agentów z CRM, Slackiem, WhatsApp, e-mailem i dowolnym API. Agent działa tam, gdzie pracuje Twój zespół i Twoi klienci.",
        en: "We connect agents to your CRM, Slack, WhatsApp, email and any API. The agent works where your team and your customers already are.",
      },
    },
    {
      icon: "Network",
      title: {
        pl: "Orkiestracja wielu agentów",
        en: "Multi-agent orchestration",
      },
      desc: {
        pl: "Złożone zadania dzielimy między wyspecjalizowanych agentów, którzy współpracują i przekazują sobie kontekst — od triage'u po finalną akcję.",
        en: "We split complex tasks across specialized agents that cooperate and hand off context — from triage to the final action.",
      },
    },
    {
      icon: "ShieldCheck",
      title: {
        pl: "Self-hosting i kontrola danych",
        en: "Self-hosting and data control",
      },
      desc: {
        pl: "n8n uruchamiamy self-hosted lub w chmurze. Wrażliwe dane zostają u Ciebie, bez vendor lock-in i bez przekazywania ich do zamkniętej platformy.",
        en: "We run n8n self-hosted or in the cloud. Sensitive data stays with you, with no vendor lock-in and nothing handed to a closed platform.",
      },
    },
  ],

  steps: [
    {
      title: {
        pl: "Warsztat i wybór use-case",
        en: "Workshop and use-case selection",
      },
      desc: {
        pl: "Określamy proces, który agent ma przejąć, dane wejściowe, oczekiwane akcje i mierzalny efekt. Wybieramy use-case z najszybszym zwrotem.",
        en: "We define the process the agent will take over, its inputs, expected actions and a measurable outcome. We pick the use case with the fastest return.",
      },
    },
    {
      title: {
        pl: "Projekt agenta",
        en: "Agent design",
      },
      desc: {
        pl: "Projektujemy logikę agenta: rolę, dostępne narzędzia, źródła wiedzy, granice decyzji i moment przekazania sprawy do człowieka. Dobieramy model (OpenAI, Anthropic lub lokalny).",
        en: "We design the agent's logic: its role, available tools, knowledge sources, decision boundaries and the point of human handoff. We select the model (OpenAI, Anthropic or local).",
      },
    },
    {
      title: {
        pl: "Budowa w n8n i integracje",
        en: "Build in n8n and integrations",
      },
      desc: {
        pl: "Budujemy workflow agentowe w n8n, podłączamy narzędzia, API, CRM i kanały (Slack, WhatsApp, e-mail). Konfigurujemy webhooki i obsługę zdarzeń.",
        en: "We build the agentic workflows in n8n, connect tools, APIs, CRM and channels (Slack, WhatsApp, email). We configure webhooks and event handling.",
      },
    },
    {
      title: {
        pl: "Testy i strojenie",
        en: "Testing and tuning",
      },
      desc: {
        pl: "Testujemy agenta na realnych scenariuszach, strojimy prompty i narzędzia, ustawiamy zabezpieczenia i przypadki brzegowe. Uruchamiamy logowanie przebiegów.",
        en: "We test the agent on real scenarios, tune prompts and tools, set up guardrails and edge cases. We enable run logging.",
      },
    },
    {
      title: {
        pl: "Hosting i utrzymanie",
        en: "Hosting and maintenance",
      },
      desc: {
        pl: "Wdrażamy agenta na produkcję (self-hosted lub chmura), uruchamiamy monitoring i alerty, a następnie utrzymujemy, aktualizujemy i rozwijamy w miarę potrzeb.",
        en: "We deploy the agent to production (self-hosted or cloud), set up monitoring and alerts, then maintain, update and extend it as needed.",
      },
    },
  ],

  packages: [
    {
      name: {
        pl: "Agent MVP",
        en: "Agent MVP",
      },
      priceFrom: "3 500",
      period: {
        pl: "jednorazowo",
        en: "one-off",
      },
      features: [
        {
          pl: "Warsztat i wybór jednego use-case",
          en: "Workshop and selection of one use case",
        },
        {
          pl: "Jeden agent w n8n z podstawowymi narzędziami",
          en: "One agent in n8n with core tools",
        },
        {
          pl: "Podłączenie do jednego kanału (np. e-mail lub Slack)",
          en: "Connection to one channel (e.g. email or Slack)",
        },
        {
          pl: "Konfiguracja modelu (OpenAI lub Anthropic)",
          en: "Model setup (OpenAI or Anthropic)",
        },
        {
          pl: "Testy i przekazanie działającego agenta",
          en: "Testing and handover of a working agent",
        },
      ],
    },
    {
      name: {
        pl: "Agent + integracje",
        en: "Agent + integrations",
      },
      priceFrom: "7 900",
      period: {
        pl: "jednorazowo",
        en: "one-off",
      },
      features: [
        {
          pl: "Wszystko z pakietu Agent MVP",
          en: "Everything in the Agent MVP package",
        },
        {
          pl: "Integracje z CRM, WhatsApp, e-mail i wybranym API",
          en: "Integrations with CRM, WhatsApp, email and a chosen API",
        },
        {
          pl: "Baza wiedzy firmy (RAG) z odwołaniem do źródeł",
          en: "Company knowledge base (RAG) with source citations",
        },
        {
          pl: "Orkiestracja wielu agentów i przekazanie do człowieka",
          en: "Multi-agent orchestration and human handoff",
        },
        {
          pl: "Logowanie przebiegów i zabezpieczenia (guardrails)",
          en: "Run logging and guardrails",
        },
      ],
    },
    {
      name: {
        pl: "Hosting i utrzymanie",
        en: "Hosting and maintenance",
      },
      priceFrom: "900",
      period: {
        pl: "miesięcznie",
        en: "per month",
      },
      highlight: true,
      features: [
        {
          pl: "Hosting n8n (self-hosted lub chmura)",
          en: "n8n hosting (self-hosted or cloud)",
        },
        {
          pl: "Monitoring, alerty i logowanie działania agentów",
          en: "Monitoring, alerts and agent activity logging",
        },
        {
          pl: "Aktualizacje n8n, modeli i integracji",
          en: "Updates to n8n, models and integrations",
        },
        {
          pl: "Strojenie promptów i poprawki na podstawie logów",
          en: "Prompt tuning and fixes based on logs",
        },
        {
          pl: "Wsparcie i pula godzin na rozwój agentów",
          en: "Support and an hours pool for agent development",
        },
      ],
    },
  ],

  faq: [
    {
      q: {
        pl: "Self-hosting czy chmura — co wybrać?",
        en: "Self-hosting or cloud — which to choose?",
      },
      a: {
        pl: "Self-hosting daje pełną kontrolę nad danymi i niezależność, co ma znaczenie przy wrażliwych informacjach lub wymogach zgodności — wymaga jednak własnej infrastruktury. Chmura jest szybsza w starcie i prostsza w utrzymaniu. Dobieramy wariant do Twoich wymagań dotyczących danych, kosztów i tempa wdrożenia, a n8n działa tak samo dobrze w obu modelach.",
        en: "Self-hosting gives full control over data and independence, which matters for sensitive information or compliance requirements — but it needs your own infrastructure. The cloud is faster to start and simpler to maintain. We match the option to your data, cost and timeline requirements, and n8n works equally well in both models.",
      },
    },
    {
      q: {
        pl: "Jakie są koszty modeli i API?",
        en: "What are the costs of models and APIs?",
      },
      a: {
        pl: "Koszty użycia modeli (OpenAI, Anthropic) i płatnych API są oddzielne od naszej wyceny i rozliczane wg faktycznego zużycia (tokeny, zapytania) bezpośrednio u dostawcy. Na etapie projektu szacujemy spodziewane koszty i dobieramy model oraz architekturę tak, aby ograniczyć zużycie. Przy wrażliwych danych lub dużym wolumenie rozważamy modele lokalne, gdzie nie płacisz za tokeny.",
        en: "Model usage (OpenAI, Anthropic) and paid API costs are separate from our fee and billed by actual usage (tokens, requests) directly by the provider. During design we estimate expected costs and choose the model and architecture to limit consumption. For sensitive data or high volume we consider local models, where you don't pay per token.",
      },
    },
    {
      q: {
        pl: "Jak wygląda bezpieczeństwo i ochrona danych?",
        en: "How do you handle security and data protection?",
      },
      a: {
        pl: "Przy self-hostingu dane nie opuszczają Twojej infrastruktury, a dostępy i klucze trzymamy w bezpiecznym magazynie poświadczeń n8n. Ustawiamy zabezpieczenia agenta (guardrails), ograniczamy zakres jego uprawnień do niezbędnego minimum i logujemy działania do audytu. Przy modelach chmurowych wybieramy dostawców i ustawienia zgodne z Twoją polityką prywatności.",
        en: "With self-hosting, data never leaves your infrastructure, and accesses and keys are kept in n8n's secure credential store. We set up agent guardrails, limit its permissions to the necessary minimum and log actions for auditing. With cloud models we choose providers and settings that align with your privacy policy.",
      },
    },
    {
      q: {
        pl: "Dlaczego n8n, a nie gotowa platforma chatbotowa?",
        en: "Why n8n and not a ready-made chatbot platform?",
      },
      a: {
        pl: "n8n daje pełną kontrolę nad logiką agenta jako wizualnym workflow, swobodę integracji z dowolnym API oraz możliwość self-hostingu — bez vendor lock-in. Gotowe platformy są szybkie na start, ale zamykają Cię w swoim modelu cenowym i ograniczeniach. Z n8n agent rośnie razem z Twoimi procesami, a Ty zostajesz właścicielem rozwiązania.",
        en: "n8n gives full control over the agent's logic as a visual workflow, freedom to integrate with any API, and the option of self-hosting — with no vendor lock-in. Ready-made platforms are quick to start but lock you into their pricing model and limits. With n8n the agent grows with your processes and you remain the owner of the solution.",
      },
    },
    {
      q: {
        pl: "Czy agent w pełni zastąpi mój zespół?",
        en: "Will the agent fully replace my team?",
      },
      a: {
        pl: "Nie — agent przejmuje powtarzalne i dobrze opisane zadania (kwalifikacja leadów, typowe zapytania, pierwsza linia obsługi), a sprawy nietypowe przekazuje człowiekowi wraz z kontekstem. Celem jest odciążenie zespołu i szybsza obsługa, a nie udawanie, że AI zrobi wszystko. Granice decyzji i moment przekazania ustalamy wspólnie na etapie projektu.",
        en: "No — the agent takes over repetitive, well-defined tasks (lead qualification, typical questions, first-line support) and hands non-standard cases to a human along with context. The goal is to relieve the team and speed up handling, not to pretend AI does everything. Decision boundaries and the handoff point are set together during design.",
      },
    },
  ],
};
