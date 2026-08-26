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

  contactPersonPoint1: { pl: "Odpowiedź tego samego dnia roboczego", en: "Reply the same business day" },
  contactPersonPoint2: { pl: "Rozmawiasz z zespołem, nie z systemem zgłoszeń", en: "You talk to the team, not to a ticket system" },
  contactPersonPoint3: { pl: "Wycena bez zobowiązań", en: "A quote with no strings attached" },

  // Pasy z postacią — człowiek pokazujący, co dalej.
  helpKicker: { pl: "Jesteśmy pod ręką", en: "We are here" },
  helpTitle: { pl: "Pomagamy, bo lubimy", en: "We help because we like it" },
  helpLead: {
    pl: "Nawet jeśli jeszcze nie jesteś naszym klientem. Napisz, z czym mierzy się Twoja firma — odpowiemy konkretnie, bez ofert wysyłanych z automatu.",
    en: "Even if you are not our client yet. Tell us what your company is dealing with — you will get a concrete answer, not an automated offer.",
  },
  helpAction: { pl: "Napisz do nas", en: "Write to us" },

  packagesPersonKicker: { pl: "Nie wiesz, co wybrać?", en: "Not sure which one?" },
  packagesPersonTitle: {
    pl: "Podpowiemy, który zakres ma sens",
    en: "We will tell you which scope makes sense",
  },
  packagesPersonLead: {
    pl: "Pakiety to punkt wyjścia, nie sztywna lista. Napisz, co chcesz osiągnąć — dobierzemy zakres do tego, a nie odwrotnie.",
    en: "Packages are a starting point, not a fixed list. Tell us what you want to achieve and we will match the scope to it, not the other way round.",
  },

  // Panel dostępności.
  a11yOpen: { pl: "Ustawienia dostępności", en: "Accessibility settings" },
  a11yTitle: { pl: "Ułatwienia dostępu", en: "Accessibility" },
  a11yTextSize: { pl: "Wielkość tekstu", en: "Text size" },
  a11yTextNormal: { pl: "Zwykła", en: "Normal" },
  a11yTextLarge: { pl: "Większa", en: "Larger" },
  a11yTextHuge: { pl: "Największa", en: "Largest" },
  a11yContrast: { pl: "Kontrast", en: "Contrast" },
  a11yContrastNormal: { pl: "Zwykły", en: "Normal" },
  a11yContrastHigh: { pl: "Wysoki", en: "High" },
  a11yContrastYellow: { pl: "Żółty na czarnym", en: "Yellow on black" },
  a11yContrastSystem: { pl: "Jak w systemie", en: "Match system" },
  a11yContrastHint: {
    pl: "Wysoki to czarny tekst na bieli. Żółty na czarnym to tryb dla osób słabowidzących. „Jak w systemie” podnosi kontrast tylko wtedy, gdy prosi o to Twój komputer.",
    en: "High means black text on white. Yellow on black is the mode for people with low vision. “Match system” raises contrast only when your computer asks for it.",
  },
  a11yBarLabel: { pl: "Ułatwienia dostępu", en: "Accessibility tools" },
  a11ySmaller: { pl: "Pomniejsz tekst", en: "Decrease text size" },
  a11yBigger: { pl: "Powiększ tekst", en: "Increase text size" },
  a11yYellowShort: { pl: "Kontrast żółto-czarny", en: "Yellow on black contrast" },
  a11yMore: { pl: "Więcej ustawień", en: "More settings" },
  a11yUnderline: { pl: "Podkreślaj odnośniki", en: "Underline links" },
  a11yUnderlineHint: {
    pl: "Odnośniki rozpoznasz po kształcie, nie tylko po kolorze.",
    en: "Links become recognisable by shape, not only by colour.",
  },
  a11yReset: { pl: "Przywróć ustawienia domyślne", en: "Reset to defaults" },
  a11yClose: { pl: "Zamknij", en: "Close" },
  a11yOn: { pl: "włączone", en: "on" },
  a11yOff: { pl: "wyłączone", en: "off" },

  // Komunikaty nakładane na zdjęcia — usługa „w działaniu".
  showcaseBadge: {
    pl: "Raport gotowy — pozycje w górę o 34%",
    en: "Report ready — rankings up by 34%",
  },
  contactPersonKicker: { pl: "Jesteśmy pod ręką", en: "We are here" },
  contactPersonTitle: {
    pl: "Odpowiada człowiek, nie automat",
    en: "A person replies, not a bot",
  },
  contactPersonLead: {
    pl: "Piszesz do zespołu, który poprowadzi Twój projekt. Bez systemu zgłoszeń i bez przerzucania sprawy między działami.",
    en: "You write to the team that will run your project. No ticket system, no passing your case between departments.",
  },
  contactPersonAlt: {
    pl: "Konsultantka APIOS przy biurku, w słuchawkach z mikrofonem",
    en: "APIOS consultant at her desk, wearing a headset",
  },

  // Formularz kontaktowy.
  pricingFormNote: {
    pl: "Wycenę przygotowujemy indywidualnie — napisz w formularzu poniżej, co chcesz osiągnąć.",
    en: "We prepare each quote individually — use the form below to tell us what you want to achieve.",
  },

  formHeading: { pl: "Napisz do nas", en: "Write to us" },
  formLead: {
    pl: "Odpowiadamy tego samego dnia roboczego. Bez zobowiązań i bez automatycznych ofert.",
    en: "We reply the same business day. No commitments, no automated offers.",
  },
  formSubjectFixed: { pl: "Dotyczy", en: "Regarding" },
  formName: { pl: "Imię i nazwisko", en: "Name" },
  formNamePlaceholder: { pl: "Jan Kowalski", en: "John Smith" },
  formEmail: { pl: "Adres e-mail", en: "Email address" },
  formPhone: { pl: "Telefon", en: "Phone" },
  formOptional: { pl: "nieobowiązkowe", en: "optional" },
  formSubject: { pl: "Temat", en: "Subject" },
  formSubjectPlaceholder: { pl: "W czym możemy pomóc?", en: "How can we help?" },
  formMessage: { pl: "Wiadomość", en: "Message" },
  formMessagePlaceholder: {
    pl: "Napisz kilka zdań o tym, co chcesz osiągnąć.",
    en: "Tell us in a few sentences what you want to achieve.",
  },
  formConsent: {
    pl: "Zgadzam się na kontakt w sprawie tego zapytania. Dane wykorzystamy wyłącznie do odpowiedzi.",
    en: "I agree to be contacted about this enquiry. We will use the data only to reply.",
  },
  formSubmit: { pl: "Wyślij wiadomość", en: "Send message" },
  formSending: { pl: "Wysyłam…", en: "Sending…" },
  formSuccessTitle: { pl: "Wiadomość poszła", en: "Message sent" },
  formSuccess: {
    pl: "Dziękujemy. Odezwiemy się na podany adres — zwykle jeszcze tego samego dnia.",
    en: "Thank you. We will reply to the address you gave — usually the same day.",
  },
  formAgain: { pl: "Wyślij kolejną wiadomość", en: "Send another message" },
  formErrorValidation: {
    pl: "Sprawdź zaznaczone pola — czegoś w nich brakuje.",
    en: "Please check the highlighted fields — something is missing.",
  },
  formErrorRobot: {
    pl: "Nie udało się potwierdzić, że jesteś człowiekiem. Odśwież stronę i spróbuj jeszcze raz.",
    en: "We could not confirm you are human. Refresh the page and try again.",
  },
  formErrorLimit: {
    pl: "To już kilka wiadomości z tego miejsca. Odczekaj chwilę albo napisz wprost na nasz adres.",
    en: "That is several messages from here already. Wait a moment or write to us directly.",
  },
  formErrorServer: {
    pl: "Coś po naszej stronie nie zadziałało. Napisz proszę wprost na nasz adres.",
    en: "Something went wrong on our side. Please write to us directly.",
  },
  formFieldName: { pl: "Podaj imię i nazwisko (co najmniej 2 znaki).", en: "Enter your name (at least 2 characters)." },
  formFieldEmail: { pl: "Podaj poprawny adres e-mail.", en: "Enter a valid email address." },
  formFieldPhone: { pl: "Numer wygląda na niepełny.", en: "That phone number looks incomplete." },
  formFieldSubject: { pl: "Podaj temat wiadomości.", en: "Enter a subject." },
  formFieldMessage: { pl: "Napisz przynajmniej kilka zdań (min. 20 znaków).", en: "Write at least a few sentences (min. 20 characters)." },
  formFieldConsent: { pl: "Bez zgody nie możemy odpisać.", en: "Without consent we cannot reply." },
  formProtected: {
    pl: "Formularz chroni Cloudflare Turnstile — bez śledzenia i zwykle bez klikania.",
    en: "This form is protected by Cloudflare Turnstile — no tracking, usually no clicking.",
  },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;

/** Zwraca funkcję tłumaczącą klucz UI w danym locale. */
export function ui(locale: Locale) {
  return (key: UiKey): string => UI[key][locale] ?? UI[key].pl;
}
