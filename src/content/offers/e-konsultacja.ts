import type { Offer } from "../types";

/**
 * e-Konsultacja — punkt wejścia dla klienta, który jeszcze nie wie, czego
 * potrzebuje.
 *
 * Powód obecności: pozostałe sześć obszarów opisuje gotową usługę i zakłada,
 * że ktoś już wie, o co poprosić. Większość zapytań zaczyna się inaczej —
 * od problemu („nikt nas nie znajduje", „zespół tonie w papierach"), nie od
 * nazwy usługi. Ta pozycja daje takiej osobie coś, co da się kliknąć.
 */
export const offerEKonsultacja: Offer = {
  slug: "e-konsultacja",
  icon: "CalendarClock",
  number: "08",
  accent: "accent",
  title: {
    pl: "e-Konsultacja",
    en: "e-Consultation",
  },
  tagline: {
    pl: "Trzydzieści minut rozmowy online, po której wiesz, co zrobić — także jeśli nic u nas nie zamówisz",
    en: "Thirty minutes online, after which you know what to do — even if you order nothing from us",
  },
  shortDescription: {
    pl: "Bezpłatna rozmowa online z osobą, która realnie prowadzi projekty: SEO, strony i aplikacje, automatyzacje AI albo bezpieczeństwo. Przed spotkaniem sprawdzamy Twoją stronę i sytuację, a po nim dostajesz notatkę z konkretnymi krokami.",
    en: "A free online call with someone who actually runs projects: SEO, websites and apps, AI automation or security. We review your site and situation beforehand, and afterwards you get a note with concrete next steps.",
  },
  intro: {
    pl: "Najtrudniejszy moment to nie wybór wykonawcy, tylko nazwanie problemu. Firma widzi, że coś nie działa — telefon milczy, zespół tonie w powtarzalnej robocie, strona ładuje się wieki — ale nie wie, czy to kwestia widoczności, technologii czy procesu. e-Konsultacja jest po to, żeby to rozstrzygnąć. Przed spotkaniem oglądamy Twoją stronę, wyniki w wyszukiwarce i to, co da się sprawdzić z zewnątrz. Na rozmowie mówimy, co widzimy i od czego zaczęlibyśmy na Twoim miejscu — łącznie z tym, czego nie warto robić. Po spotkaniu dostajesz notatkę z krokami uszeregowanymi według stosunku efektu do kosztu. Notatka jest Twoja: możesz ją zrealizować sam, oddać innej firmie albo wrócić do nas. Bez zobowiązania i bez opłaty.",
    en: "The hardest moment is not choosing a contractor — it is naming the problem. A company sees that something is wrong: the phone is quiet, the team is drowning in repetitive work, the site takes ages to load. But is it visibility, technology or process? The e-Consultation exists to settle that. Beforehand we look at your site, your search results and whatever can be checked from the outside. On the call we tell you what we see and where we would start in your position — including what is not worth doing. Afterwards you get a note with steps ranked by effect against cost. The note is yours: act on it yourself, hand it to another company, or come back to us. No obligation, no fee.",
  },
  metaTitle: {
    pl: "e-Konsultacja — bezpłatna rozmowa online o Twojej firmie",
    en: "e-Consultation — a free online call about your business",
  },
  metaDesc: {
    pl: "Bezpłatna 30-minutowa konsultacja online: przeglądamy Twoją stronę i sytuację, mówimy od czego zacząć i dostajesz notatkę z konkretnymi krokami. Bez zobowiązania.",
    en: "A free 30-minute online consultation: we review your site and situation, tell you where to start, and you get a note with concrete steps. No obligation.",
  },
  forWhom: [
    {
      pl: "Firmy, które wiedzą, że „coś nie działa”, ale nie potrafią wskazać, czy problem leży w widoczności, stronie czy w procesie.",
      en: "Companies that know something is wrong but cannot pinpoint whether it sits in visibility, the website or the process.",
    },
    {
      pl: "Właściciele porównujący oferty kilku wykonawców, którzy chcą zrozumieć, za co właściwie płacą.",
      en: "Owners comparing quotes from several contractors who want to understand what they are actually paying for.",
    },
    {
      pl: "Zespoły planujące automatyzację albo wdrożenie AI, które potrzebują ocenić, czy to się w ogóle opłaci.",
      en: "Teams planning automation or an AI rollout who need to judge whether it pays off at all.",
    },
    {
      pl: "Firmy po nieudanej współpracy z inną agencją, które chcą niezależnej opinii o stanie tego, co zostało.",
      en: "Companies after a failed agency relationship who want an independent opinion on what is left.",
    },
  ],
  features: [
    {
      icon: "FileSearch",
      title: { pl: "Przegląd przed rozmową", en: "Review before the call" },
      desc: {
        pl: "Zanim się spotkamy, sprawdzamy Twoją stronę, jej szybkość, widoczność w wyszukiwarce i obecność w katalogach. Wchodzisz na rozmowę, na której już wiemy, o czym mówimy.",
        en: "Before we meet we check your site, its speed, search visibility and directory presence. You join a call where we already know what we are talking about.",
      },
    },
    {
      icon: "Handshake",
      title: { pl: "Rozmowa z praktykiem", en: "A call with a practitioner" },
      desc: {
        pl: "Rozmawiasz z osobą, która prowadzi projekty, nie z handlowcem czytającym skrypt. Pytania techniczne dostają techniczne odpowiedzi od razu.",
        en: "You talk to someone who runs projects, not a salesperson reading a script. Technical questions get technical answers on the spot.",
      },
    },
    {
      icon: "ListChecks",
      title: { pl: "Notatka z krokami", en: "A note with next steps" },
      desc: {
        pl: "Po spotkaniu dostajesz zwięzłe podsumowanie: co zrobić najpierw, co potem, a czego nie warto ruszać. Uszeregowane według efektu w stosunku do kosztu.",
        en: "After the meeting you get a concise summary: what to do first, what next, and what is not worth touching. Ranked by effect against cost.",
      },
    },
    {
      icon: "Eye",
      title: { pl: "Także to, czego nie sprzedajemy", en: "Including what we do not sell" },
      desc: {
        pl: "Jeśli Twój problem rozwiąże darmowe narzędzie albo zmiana w procesie, powiemy to wprost. Konsultacja, która kończy się zawsze tą samą rekomendacją, jest nic niewarta.",
        en: "If a free tool or a process change solves your problem, we will say so plainly. A consultation that always ends with the same recommendation is worthless.",
      },
    },
    {
      icon: "Gauge",
      title: { pl: "Widełki kosztu i czasu", en: "Cost and time ranges" },
      desc: {
        pl: "Dla każdego kroku podajemy przedział ceny i czasu — żebyś mógł zaplanować budżet, zanim poprosisz kogokolwiek o wycenę.",
        en: "For each step we give a price and time range — so you can plan a budget before asking anyone for a quote.",
      },
    },
    {
      icon: "ShieldCheck",
      title: { pl: "Poufność", en: "Confidentiality" },
      desc: {
        pl: "Wszystko, co powiesz o firmie, zostaje między nami. Na życzenie podpisujemy umowę o poufności przed rozmową.",
        en: "Everything you say about your company stays between us. On request we sign a confidentiality agreement before the call.",
      },
    },
  ],
  steps: [
    {
      title: { pl: "Zgłoszenie", en: "Request" },
      desc: {
        pl: "Piszesz do nas w dwóch zdaniach, czego dotyczy sprawa i podajesz adres strony. Odpowiadamy w jeden dzień roboczy z terminami do wyboru.",
        en: "You write us two sentences about the matter and give us your website address. We reply within one business day with dates to choose from.",
      },
    },
    {
      title: { pl: "Przygotowanie", en: "Preparation" },
      desc: {
        pl: "Przed spotkaniem sprawdzamy stronę, wyniki wyszukiwania i wszystko, co widać z zewnątrz. Zajmuje nam to zwykle godzinę i nic za nie nie płacisz.",
        en: "Before the meeting we check the site, search results and everything visible from the outside. It usually takes us an hour and costs you nothing.",
      },
    },
    {
      title: { pl: "Rozmowa", en: "The call" },
      desc: {
        pl: "Trzydzieści minut wideo albo telefonu. Mówimy, co znaleźliśmy, Ty pytasz o wszystko, co niejasne. Bez prezentacji i bez slajdów.",
        en: "Thirty minutes on video or phone. We tell you what we found, you ask about anything unclear. No presentation, no slides.",
      },
    },
    {
      title: { pl: "Notatka", en: "The note" },
      desc: {
        pl: "W ciągu dwóch dni roboczych dostajesz podsumowanie z krokami, widełkami kosztu i wskazaniem, co zrobić najpierw. Dalsza decyzja należy do Ciebie.",
        en: "Within two business days you get a summary with steps, cost ranges and a clear first move. What happens next is your decision.",
      },
    },
  ],
  packages: [
    {
      name: { pl: "Rozmowa", en: "Call" },
      priceFrom: "0",
      period: { pl: "bezpłatnie", en: "free" },
      highlight: true,
      features: [
        { pl: "Przegląd strony i widoczności przed spotkaniem", en: "Site and visibility review before the meeting" },
        { pl: "30 minut rozmowy online z praktykiem", en: "30 minutes online with a practitioner" },
        { pl: "Notatka z krokami i widełkami kosztu", en: "A note with steps and cost ranges" },
        { pl: "Bez zobowiązania i bez oferty w załączniku", en: "No obligation, no quote attached" },
      ],
    },
    {
      name: { pl: "Audyt pisemny", en: "Written audit" },
      priceFrom: "1 200",
      period: { pl: "jednorazowo", en: "one-off" },
      features: [
        { pl: "Wszystko z rozmowy bezpłatnej", en: "Everything from the free call" },
        { pl: "Pełny audyt techniczny i treściowy na piśmie", en: "Full technical and content audit in writing" },
        { pl: "Plan wdrożenia na najbliższe pół roku", en: "An implementation plan for the next six months" },
        { pl: "Druga rozmowa omawiająca dokument", en: "A second call to walk through the document" },
        { pl: "Kwota odliczana od pierwszego zlecenia", en: "The fee is deducted from your first order" },
      ],
    },
    {
      name: { pl: "Opieka doradcza", en: "Advisory retainer" },
      priceFrom: "900",
      period: { pl: "miesięcznie", en: "per month" },
      features: [
        { pl: "Godzina konsultacji w każdym miesiącu", en: "One hour of consultation every month" },
        { pl: "Bieżące odpowiedzi na pytania mailem", en: "Ongoing answers to questions by email" },
        { pl: "Przegląd ofert od innych wykonawców", en: "Review of quotes from other contractors" },
        { pl: "Umowa na miesiąc, bez okresu wypowiedzenia", en: "Monthly agreement, no notice period" },
      ],
    },
  ],
  faq: [
    {
      q: { pl: "Naprawdę bezpłatnie? Gdzie jest haczyk?", en: "Genuinely free? Where is the catch?" },
      a: {
        pl: "Nie ma haczyka, jest rachunek ekonomiczny. Godzina naszego przygotowania i pół godziny rozmowy kosztuje nas mniej niż pozyskanie klienta reklamą. Część rozmów kończy się współpracą, część nie — i to jest wliczone w koszt.",
        en: "There is no catch, there is arithmetic. An hour of our preparation plus half an hour of talking costs us less than acquiring a client through advertising. Some calls lead to work, some do not — that is priced in.",
      },
    },
    {
      q: { pl: "Czy dostanę konkretne liczby, czy ogólniki?", en: "Will I get concrete numbers or generalities?" },
      a: {
        pl: "Konkrety w granicach tego, co widać z zewnątrz: szybkość strony, pozycje na frazy, błędy techniczne, luki w katalogach. Tego, co wymaga dostępu do Twoich narzędzi analitycznych, nie zgadujemy — mówimy wprost, że trzeba to sprawdzić.",
        en: "Concrete within what is visible from outside: site speed, keyword positions, technical errors, gaps in directories. What requires access to your analytics we do not guess — we say plainly that it needs checking.",
      },
    },
    {
      q: { pl: "Prowadzę małą firmę. Nie jestem za mały?", en: "I run a small business. Am I too small?" },
      a: {
        pl: "Nie. Przy mniejszej firmie rozmowa bywa nawet bardziej użyteczna, bo pojedyncza dobra decyzja waży więcej niż w dużej organizacji. Czasem kończy się na wskazaniu dwóch rzeczy do zrobienia własnymi siłami.",
        en: "No. With a smaller company the call is often more useful, because a single good decision weighs more than in a large organisation. Sometimes it ends with two things you can do yourself.",
      },
    },
    {
      q: { pl: "Czy będziecie mnie potem zasypywać telefonami?", en: "Will you then bombard me with calls?" },
      a: {
        pl: "Nie. Po wysłaniu notatki odzywamy się raz, żeby zapytać, czy coś wymaga wyjaśnienia. Jeśli nie odpiszesz, temat zamykamy.",
        en: "No. After sending the note we follow up once to ask whether anything needs clarifying. If you do not reply, we close the matter.",
      },
    },
    {
      q: { pl: "W jakim języku prowadzicie rozmowę?", en: "What language is the call in?" },
      a: {
        pl: "Po polsku albo po angielsku — jak wolisz. Notatkę dostajesz w tym samym języku.",
        en: "Polish or English, whichever you prefer. The note comes in the same language.",
      },
    },
  ],
};
