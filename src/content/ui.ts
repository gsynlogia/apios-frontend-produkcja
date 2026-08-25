import type { Locale, Localized } from "./types";

/** Wspólne stringi UI (chrome). Bilingwalne — wybór przez `t(locale)`. */
export const UI = {
  // chrome / nav
  contact: { pl: "Kontakt", en: "Contact" },
  allServices: { pl: "Cała oferta", en: "All services" },
  menu: { pl: "Menu", en: "Menu" },
  close: { pl: "Zamknij", en: "Close" },
  langSwitch: { pl: "EN", en: "PL" },

  // CTA
  getQuote: { pl: "Darmowa wycena", en: "Free quote" },
  freeConsult: { pl: "Bezpłatna konsultacja", en: "Free consultation" },
  letsTalk: { pl: "Porozmawiajmy", en: "Let's talk" },
  seeOffer: { pl: "Zobacz szczegóły", en: "See details" },
  learnMore: { pl: "Dowiedz się więcej", en: "Learn more" },
  back: { pl: "Wróć", en: "Back" },
  backToOffer: { pl: "Wszystkie usługi", en: "All services" },

  // sekcje home
  servicesKicker: { pl: "Oferta", en: "Services" },
  servicesTitle: { pl: "Wszystko w jednym miejscu, jeden partner", en: "Everything in one place, one partner" },
  servicesLead: {
    pl: "SEO, strony i aplikacje, widoczność lokalna, automatyzacje AI i cyberbezpieczeństwo — wszystko, co podnosi sprzedaż, odciąża zespół i chroni firmę.",
    en: "SEO, websites and apps, local visibility, AI automation and cybersecurity — everything that drives sales, frees your team and protects your business.",
  },
  whyKicker: { pl: "Dlaczego APIOS", en: "Why APIOS" },
  whyTitle: { pl: "Konkrety zamiast obietnic", en: "Substance over promises" },
  processKicker: { pl: "Jak pracujemy", en: "How we work" },
  processTitle: { pl: "Przejrzysty proces", en: "A transparent process" },
  ctaTitle: { pl: "Zwiększ widoczność i zautomatyzuj firmę", en: "Grow visibility, automate your business" },
  ctaLead: {
    pl: "Opisz nam cel — w 24 h wrócimy z propozycją i wstępną wyceną.",
    en: "Tell us your goal — we'll respond within 24h with a proposal and an initial quote.",
  },

  // oferta detail
  forWhom: { pl: "Dla kogo", en: "Who it's for" },
  whatYouGet: { pl: "Co dostajesz", en: "What you get" },
  howItWorks: { pl: "Jak to działa", en: "How it works" },
  packages: { pl: "Pakiety i wycena", en: "Packages & pricing" },
  faq: { pl: "Najczęstsze pytania", en: "FAQ" },
  popular: { pl: "Najczęściej wybierany", en: "Most popular" },

  // Wycena — serwis nie podaje kwot. Powód w komentarzu przy OfferPackage.
  askForQuote: { pl: "Zapytaj o wycenę", en: "Ask for a quote" },
  pricingNote: {
    pl: "Wycena powstaje po rozmowie — zależy od zakresu, stanu wyjściowego i tempa prac. Napisz, czego potrzebujesz, a odeślemy propozycję z widełkami.",
    en: "Pricing follows a conversation — it depends on scope, starting point and pace. Tell us what you need and we will come back with a proposal and ranges.",
  },
  pricingMailSubject: { pl: "Zapytanie o wycenę", en: "Request for a quote" },
  pricingMailNote: {
    pl: "Wolisz napisać bezpośrednio? Zapytania o wycenę przyjmujemy pod adresem",
    en: "Prefer to write directly? We take quote requests at",
  },

  // kontakt
  contactTitle: { pl: "Skontaktuj się z nami", en: "Get in touch" },
  contactLead: {
    pl: "Napisz, z czym mierzy się Twoja firma. Odpowiadamy w ciągu jednego dnia roboczego.",
    en: "Tell us what your business is facing. We reply within one business day.",
  },

  // nawigacja dodatkowa
  navRealizacje: { pl: "Realizacje", en: "Case studies" },
  navBlog: { pl: "Blog", en: "Blog" },

  // sekcja: zaufali nam
  clientsTitle: { pl: "Zaufali nam", en: "Trusted by" },

  // sekcja: opinie
  testimonialsKicker: { pl: "Opinie", en: "Testimonials" },
  testimonialsTitle: { pl: "Co mówią klienci", en: "What clients say" },

  // sekcja: technologie
  techKicker: { pl: "Technologie", en: "Technology" },
  techTitle: { pl: "Stack, na którym budujemy", en: "The stack we build on" },
  techLead: {
    pl: "Nowoczesne, sprawdzone narzędzia — dobierane do celu, nie do mody.",
    en: "Modern, proven tools — chosen for the goal, not the hype.",
  },

  // realizacje
  realizacjeKicker: { pl: "Realizacje", en: "Case studies" },
  realizacjeTitle: { pl: "Efekty, nie obietnice", en: "Results, not promises" },
  realizacjeLead: {
    pl: "Przykładowe wdrożenia z mierzalnym wpływem na widoczność, sprzedaż i bezpieczeństwo.",
    en: "Sample projects with measurable impact on visibility, sales and security.",
  },
  caseChallenge: { pl: "Wyzwanie", en: "Challenge" },
  caseSolution: { pl: "Rozwiązanie", en: "Solution" },
  caseResults: { pl: "Efekty", en: "Results" },

  // blog
  blogKicker: { pl: "Baza wiedzy", en: "Knowledge base" },
  blogTitle: { pl: "Blog APIOS", en: "APIOS Blog" },
  blogLead: {
    pl: "Praktyczna wiedza o SEO, stronach, automatyzacji AI i bezpieczeństwie.",
    en: "Practical knowledge on SEO, websites, AI automation and security.",
  },
  readMore: { pl: "Czytaj dalej", en: "Read more" },
  backToBlog: { pl: "Wszystkie wpisy", en: "All posts" },
  backToCases: { pl: "Wszystkie realizacje", en: "All case studies" },

  // sekcja efekty w ofercie
  offerResults: { pl: "Efekty, które dostarczamy", en: "Results we deliver" },

  // blok „treść obok zdjęcia" na stronie głównej
  showcaseKicker: { pl: "Efekty", en: "Results" },
  showcaseTitle: {
    pl: "Widoczność, którą widać w liczbach",
    en: "Visibility you can see in the numbers",
  },
  showcaseLead: {
    pl: "Nie zostawiamy Cię z raportem, którego nikt nie czyta. Co miesiąc dostajesz jedno zestawienie: co zrobiliśmy, co się zmieniło w wynikach i co robimy dalej.",
    en: "We won't leave you with a report nobody reads. Every month you get one summary: what we did, what changed in the numbers and what comes next.",
  },
  showcaseBullet1: {
    pl: "Pozycje, ruch i konwersje w jednym miejscu — bez przełączania między narzędziami",
    en: "Rankings, traffic and conversions in one place — no switching between tools",
  },
  showcaseBullet2: {
    pl: "Raport w Twojej marce, jeśli odsprzedajesz usługę dalej",
    en: "A white-label report if you resell the service",
  },
  showcaseBullet3: {
    pl: "Stały kontakt z osobą, która prowadzi Twój projekt — nie z systemem zgłoszeń",
    en: "Direct contact with the person running your project — not a ticket system",
  },
  showcaseAlt: {
    pl: "Tablet na jasnym biurku z wykresem rosnących wyników, obok notes i długopis",
    en: "A tablet on a light desk showing a rising performance chart, notebook and pen beside it",
  },

  // blok „dlaczego my" ze zdjęciem
  whyAlt: {
    pl: "Dwie osoby omawiają projekt przy laptopie w jasnej sali spotkań",
    en: "Two people discussing a project over a laptop in a bright meeting room",
  },
  processAlt: {
    pl: "Dłonie układają karteczki w kolejność na jasnym biurku obok laptopa",
    en: "Hands arranging cards into a sequence on a light desk next to a laptop",
  },
  aboutAlt: {
    pl: "Wnętrze jasnej pracowni z drewnianymi biurkami i roślinami",
    en: "Interior of a bright studio with light oak desks and plants",
  },

  // Zgoda na ciasteczka. Wcześniej te teksty stały wpisane wprost w komponencie,
  // przez co odwiedzający wersję angielską widział polski baner (sekcja 29.3).
  cookieBarText: { pl: "Używamy plików cookie.", en: "We use cookies." },
  cookiePolicy: { pl: "Polityka prywatności", en: "Privacy policy" },
  cookieNecessaryOnly: { pl: "Tylko niezbędne", en: "Necessary only" },
  cookieCustomize: { pl: "Dostosuj", en: "Customize" },
  cookieAcceptAll: { pl: "Akceptuj wszystkie", en: "Accept all" },
  cookieManage: { pl: "Zarządzaj ciasteczkami", en: "Manage cookies" },
  cookieDialogLabel: { pl: "Zgoda na pliki cookie", en: "Cookie consent" },
  cookieSettingsTitle: { pl: "Ustawienia prywatności", en: "Privacy settings" },
  cookieSettingsLead: {
    pl: "Używamy plików cookie, aby zapewnić najlepsze doświadczenie na naszej stronie. Poniżej możesz zarządzać swoimi preferencjami.",
    en: "We use cookies to give you the best experience on our site. You can manage your preferences below.",
  },
  cookieSave: { pl: "Zapisz ustawienia", en: "Save settings" },
  cookieAlwaysOn: { pl: "Zawsze aktywne", en: "Always on" },
  cookieMoreInfo: {
    pl: "Więcej o tym, jak przetwarzamy Twoje dane, znajdziesz w Polityce prywatności.",
    en: "More about how we process your data is in our privacy policy.",
  },
  cookieNecessaryTitle: { pl: "Niezbędne pliki cookie", en: "Necessary cookies" },
  cookieNecessaryDesc: {
    pl: "Konieczne do działania strony — nie da się ich wyłączyć. Obejmują podstawowe funkcje bezpieczeństwa i dostępności.",
    en: "Required for the site to work — they cannot be turned off. They cover basic security and accessibility functions.",
  },
  cookieAnalyticsTitle: { pl: "Pliki cookie analityczne", en: "Analytics cookies" },
  cookieAnalyticsDesc: {
    pl: "Pozwalają nam sprawdzić, jak korzystasz ze strony, żebyśmy mogli mierzyć i poprawiać jej działanie.",
    en: "They let us see how you use the site so we can measure and improve how it works.",
  },
  cookieMarketingTitle: { pl: "Pliki cookie marketingowe", en: "Marketing cookies" },
  cookieMarketingDesc: {
    pl: "Służą do pokazywania reklam dopasowanych do Ciebie i do mierzenia skuteczności kampanii.",
    en: "They are used to show ads relevant to you and to measure campaign effectiveness.",
  },
  cookiePreferencesTitle: { pl: "Pliki cookie preferencji", en: "Preference cookies" },
  cookiePreferencesDesc: {
    pl: "Pozwalają stronie zapamiętać Twoje wybory, na przykład język albo region.",
    en: "They let the site remember your choices, such as language or region.",
  },

  // Mapa siedziby w zakładce kontaktu.
  mapHeading: { pl: "Gdzie nas znajdziesz", en: "Where to find us" },
  mapAria: { pl: "Mapa z lokalizacją biura APIOS", en: "Map showing the APIOS office location" },
  mapOpen: { pl: "Otwórz w OpenStreetMap", en: "Open in OpenStreetMap" },

  // Nota o udziale sztucznej inteligencji — art. 50 rozporządzenia UE 2024/1689.
  // Zdanie ma nazwać rzecz wprost i na tym poprzestać: przepis wymaga jasnego
  // ujawnienia, a nie rozprawy prawnej w stopce każdej podstrony.
  aiNotice: {
    pl: "Treści i zdjęcia w tym serwisie powstają przy wsparciu sztucznej inteligencji.",
    en: "Content and images on this site are created with the support of artificial intelligence.",
  },
  aiNoticeLabel: {
    pl: "Informacja o udziale sztucznej inteligencji",
    en: "Notice on the use of artificial intelligence",
  },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;

/** Zwraca funkcję tłumaczącą klucz UI w danym locale. */
export function ui(locale: Locale) {
  return (key: UiKey): string => UI[key][locale] ?? UI[key].pl;
}
