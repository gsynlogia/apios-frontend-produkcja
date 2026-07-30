import type { Offer } from "../types";

export const offerCyberbezpieczenstwo: Offer = {
  slug: "cyberbezpieczenstwo",
  icon: "ShieldCheck",
  number: "06",
  accent: "accent",
  title: {
    pl: "Cyberbezpieczeństwo",
    en: "Cybersecurity",
  },
  tagline: {
    pl: "Audyt, zabezpieczenie i monitoring — zanim podatność znajdzie ktoś inny",
    en: "Audit, hardening and monitoring — before someone else finds the vulnerability",
  },
  shortDescription: {
    pl: "Audyty bezpieczeństwa, testy penetracyjne, hardening serwerów i aplikacji, kopie zapasowe oraz monitoring. Pomagamy też uporządkować zgodność z RODO i NIS2. Konkretne rekomendacje i wdrożenie, nie tylko raport do szuflady.",
    en: "Security audits, penetration tests, server and application hardening, backups and monitoring. We also help with GDPR and NIS2 compliance. Concrete recommendations and implementation, not just a report for the drawer.",
  },
  intro: {
    pl: "Większość firm dowiaduje się o luce dopiero po incydencie — gdy dane wyciekły, strona została podmieniona albo konto przejęte. APIOS odwraca tę kolejność: najpierw sprawdzamy, gdzie jesteś podatny, a potem zamykamy te drzwi. Audytujemy aplikacje, serwery i konfiguracje, przeprowadzamy kontrolowane testy penetracyjne, wdrażamy hardening, kopie zapasowe i monitoring oraz porządkujemy procedury (RODO, NIS2). Mówimy jasnym językiem ryzyka biznesowego, nie żargonem — i zostajemy, żeby pomóc wdrożyć rekomendacje, a nie zostawić Cię z listą problemów.",
    en: "Most companies learn about a flaw only after an incident — once data has leaked, the site has been defaced or an account hijacked. APIOS reverses that order: first we find where you are exposed, then we close those doors. We audit applications, servers and configurations, run controlled penetration tests, implement hardening, backups and monitoring, and put procedures in order (GDPR, NIS2). We speak the plain language of business risk, not jargon — and we stay to help implement the recommendations rather than leave you with a list of problems.",
  },
  metaTitle: {
    pl: "Cyberbezpieczeństwo — audyt, pentesty, hardening, RODO/NIS2 | APIOS",
    en: "Cybersecurity — audit, pentests, hardening, GDPR/NIS2 | APIOS",
  },
  metaDesc: {
    pl: "Audyty bezpieczeństwa, testy penetracyjne, hardening serwerów i aplikacji, backupy, monitoring oraz wsparcie zgodności RODO i NIS2. Zabezpiecz firmę zanim zrobi to incydent. Pakiety APIOS.",
    en: "Security audits, penetration testing, server and application hardening, backups, monitoring and GDPR/NIS2 compliance support. Secure your business before an incident does. APIOS packages.",
  },
  forWhom: [
    {
      pl: "Firmy przetwarzające dane klientów (e-commerce, usługi, medycyna), dla których wyciek to realne ryzyko prawne i wizerunkowe.",
      en: "Companies processing customer data (e-commerce, services, healthcare) for which a leak is a real legal and reputational risk.",
    },
    {
      pl: "Firmy objęte lub szykujące się do wymogów NIS2 i RODO, które potrzebują uporządkować zgodność.",
      en: "Companies covered by — or preparing for — NIS2 and GDPR requirements that need to get compliance in order.",
    },
    {
      pl: "Sklepy i serwisy online, które chcą sprawdzić odporność aplikacji testem penetracyjnym przed atakiem.",
      en: "Online stores and services that want to test application resilience with a penetration test before an attacker does.",
    },
    {
      pl: "Firmy po incydencie lub podejrzeniu naruszenia, które potrzebują szybkiej diagnozy i zabezpieczenia.",
      en: "Companies after an incident or suspected breach that need fast diagnosis and containment.",
    },
  ],
  features: [
    {
      icon: "FileSearch",
      title: { pl: "Audyt bezpieczeństwa", en: "Security audit" },
      desc: {
        pl: "Przegląd aplikacji, serwerów, konfiguracji i uprawnień. Lista podatności uszeregowana wg realnego ryzyka biznesowego, z planem naprawy.",
        en: "Review of applications, servers, configurations and permissions. A list of vulnerabilities ranked by real business risk, with a remediation plan.",
      },
    },
    {
      icon: "Bug",
      title: { pl: "Testy penetracyjne", en: "Penetration testing" },
      desc: {
        pl: "Kontrolowane, etyczne próby włamania do aplikacji i infrastruktury — pokazujemy, co realnie da się wykorzystać, zanim zrobi to atakujący.",
        en: "Controlled, ethical attempts to break into your application and infrastructure — we show what is actually exploitable before an attacker does.",
      },
    },
    {
      icon: "Lock",
      title: { pl: "Hardening i konfiguracja", en: "Hardening & configuration" },
      desc: {
        pl: "Wzmacniamy serwery, aplikacje i dostęp: nagłówki bezpieczeństwa, szyfrowanie, uwierzytelnianie 2FA, zasada minimalnych uprawnień.",
        en: "We strengthen servers, applications and access: security headers, encryption, 2FA, the principle of least privilege.",
      },
    },
    {
      icon: "DatabaseBackup",
      title: { pl: "Backup i odtwarzanie", en: "Backup & recovery" },
      desc: {
        pl: "Wdrażamy kopie zapasowe w modelu 3-2-1 i testujemy odtwarzanie, by awaria czy ransomware nie oznaczały utraty danych ani działalności.",
        en: "We implement 3-2-1 backups and test recovery, so that a failure or ransomware does not mean losing data or your business.",
      },
    },
    {
      icon: "Activity",
      title: { pl: "Monitoring i reagowanie", en: "Monitoring & response" },
      desc: {
        pl: "Stały monitoring zagrożeń, alerty i procedury reagowania na incydenty — szybkie wykrycie ogranicza skutki i koszty ataku.",
        en: "Continuous threat monitoring, alerts and incident response procedures — fast detection limits the impact and cost of an attack.",
      },
    },
    {
      icon: "ScrollText",
      title: { pl: "Zgodność RODO i NIS2", en: "GDPR & NIS2 compliance" },
      desc: {
        pl: "Porządkujemy polityki, rejestry i procedury wymagane przez RODO oraz dyrektywę NIS2 — od strony technicznej i organizacyjnej.",
        en: "We organize the policies, registers and procedures required by GDPR and the NIS2 directive — both technically and organizationally.",
      },
    },
  ],
  steps: [
    {
      title: { pl: "Rozpoznanie i zakres", en: "Recon & scope" },
      desc: {
        pl: "Ustalamy, co badamy (aplikacje, serwery, sieć), na jakich zasadach i jakie są cele oraz ograniczenia testów.",
        en: "We define what is tested (apps, servers, network), under what rules, and the goals and constraints of the tests.",
      },
    },
    {
      title: { pl: "Audyt i testy", en: "Audit & testing" },
      desc: {
        pl: "Przeprowadzamy audyt konfiguracji i kontrolowane testy penetracyjne, dokumentując każdą znalezioną podatność.",
        en: "We perform a configuration audit and controlled penetration tests, documenting every vulnerability found.",
      },
    },
    {
      title: { pl: "Raport i priorytety", en: "Report & priorities" },
      desc: {
        pl: "Dostajesz czytelny raport z ryzykami uszeregowanymi wg wpływu na biznes i konkretnym planem naprawy.",
        en: "You receive a clear report with risks ranked by business impact and a concrete remediation plan.",
      },
    },
    {
      title: { pl: "Wdrożenie zabezpieczeń", en: "Implementing fixes" },
      desc: {
        pl: "Wdrażamy hardening, backupy, 2FA i poprawki — sami lub wspólnie z Twoim zespołem IT, krok po kroku.",
        en: "We implement hardening, backups, 2FA and fixes — ourselves or together with your IT team, step by step.",
      },
    },
    {
      title: { pl: "Monitoring i powtórny test", en: "Monitoring & retest" },
      desc: {
        pl: "Uruchamiamy monitoring i po wdrożeniu poprawek wykonujemy retest, by potwierdzić, że podatności zostały zamknięte.",
        en: "We enable monitoring and, after fixes, run a retest to confirm the vulnerabilities have been closed.",
      },
    },
  ],
  packages: [
    {
      name: { pl: "Audyt podstawowy", en: "Basic audit" },
      priceFrom: "2 900",
      period: { pl: "jednorazowo", en: "one-time" },
      features: [
        { pl: "Audyt konfiguracji serwera i aplikacji", en: "Server and application configuration audit" },
        { pl: "Skan podatności i nagłówków bezpieczeństwa", en: "Vulnerability and security-header scan" },
        { pl: "Raport z ryzykami wg priorytetu", en: "Risk report ranked by priority" },
        { pl: "Lista rekomendacji do wdrożenia", en: "List of recommendations to implement" },
        { pl: "Omówienie wyników na spotkaniu", en: "Walkthrough of findings on a call" },
      ],
    },
    {
      name: { pl: "Pentest aplikacji", en: "Application pentest" },
      priceFrom: "6 500",
      period: { pl: "jednorazowo", en: "one-time" },
      highlight: true,
      features: [
        { pl: "Kontrolowany test penetracyjny aplikacji webowej", en: "Controlled penetration test of the web application" },
        { pl: "Testy OWASP Top 10 i logiki biznesowej", en: "OWASP Top 10 and business-logic testing" },
        { pl: "Szczegółowy raport z dowodami (PoC)", en: "Detailed report with proof of concept" },
        { pl: "Wsparcie przy wdrażaniu poprawek", en: "Support implementing fixes" },
        { pl: "Powtórny test po naprawach", en: "Retest after remediation" },
      ],
    },
    {
      name: { pl: "Ochrona ciągła", en: "Managed security" },
      priceFrom: "1 900",
      period: { pl: "miesięcznie", en: "per month" },
      features: [
        { pl: "Monitoring zagrożeń i alerty", en: "Threat monitoring and alerts" },
        { pl: "Backupy 3-2-1 z testem odtwarzania", en: "3-2-1 backups with recovery testing" },
        { pl: "Aktualizacje i hardening w cyklu", en: "Cyclical updates and hardening" },
        { pl: "Wsparcie zgodności RODO/NIS2", en: "GDPR/NIS2 compliance support" },
        { pl: "Procedura reagowania na incydenty", en: "Incident response procedure" },
      ],
    },
  ],
  faq: [
    {
      q: { pl: "Czy test penetracyjny jest bezpieczny dla mojej działalności?", en: "Is a penetration test safe for my live business?" },
      a: {
        pl: "Tak. Testy prowadzimy w sposób kontrolowany, w uzgodnionym zakresie i oknie czasowym, a działania potencjalnie ryzykowne wykonujemy na środowisku testowym lub po wcześniejszym ustaleniu. Celem jest znalezienie podatności, nie zakłócenie pracy firmy.",
        en: "Yes. We conduct tests in a controlled way, within an agreed scope and time window, and perform potentially risky actions on a test environment or only after prior arrangement. The goal is to find vulnerabilities, not to disrupt your business.",
      },
    },
    {
      q: { pl: "Czym audyt różni się od testu penetracyjnego?", en: "What's the difference between an audit and a pentest?" },
      a: {
        pl: "Audyt to przegląd konfiguracji, kodu i procedur „od środka” — szukamy słabych punktów w ustawieniach i architekturze. Test penetracyjny to symulacja realnego ataku „z zewnątrz” — sprawdzamy, co faktycznie da się wykorzystać. Najlepsze efekty daje połączenie obu.",
        en: "An audit is an 'inside-out' review of configuration, code and procedures — we look for weak points in settings and architecture. A penetration test is a simulation of a real attack 'from the outside' — we check what is actually exploitable. Combining both gives the best results.",
      },
    },
    {
      q: { pl: "Czy pomagacie też wdrożyć poprawki, czy tylko raportujecie?", en: "Do you help implement fixes, or only report?" },
      a: {
        pl: "Pomagamy wdrożyć. Raport to początek, nie koniec — wspieramy przy hardeningu, konfiguracji backupów, 2FA i poprawkach, a po wdrożeniu wykonujemy retest. Możemy działać sami lub wspólnie z Twoim zespołem IT.",
        en: "We help implement. The report is the start, not the end — we support hardening, backup configuration, 2FA and fixes, and run a retest afterwards. We can work alone or together with your IT team.",
      },
    },
    {
      q: { pl: "Czy NIS2 dotyczy też mojej firmy?", en: "Does NIS2 apply to my company too?" },
      a: {
        pl: "Dyrektywa NIS2 obejmuje znacznie szerszy krąg firm niż wcześniejsze przepisy — w tym wiele średnich przedsiębiorstw z kluczowych sektorów i ich dostawców. W ramach audytu sprawdzamy, czy i w jakim zakresie wymogi dotyczą Twojej działalności, i co konkretnie trzeba uporządkować.",
        en: "The NIS2 directive covers a much wider range of companies than earlier regulations — including many medium-sized businesses in key sectors and their suppliers. As part of the audit we check whether and to what extent the requirements apply to your business, and what specifically needs to be put in order.",
      },
    },
  ],
};
