import type { Localized } from "./types";

/**
 * Blog / baza wiedzy (PoC — treści przykładowe). `image` = slug obrazu hero.
 * `body` to akapity (Localized[]).
 */
export interface Post {
  slug: string;
  image: string;
  date: string; // ISO
  category: Localized;
  title: Localized;
  excerpt: Localized;
  body: Localized[];
}

export const POSTS: Post[] = [
  {
    slug: "core-web-vitals-2026",
    image: "strony-internetowe",
    date: "2026-06-10",
    category: { pl: "Wydajność", en: "Performance" },
    title: { pl: "Core Web Vitals w 2026: dlaczego szybkość to SEO", en: "Core Web Vitals in 2026: why speed is SEO" },
    excerpt: { pl: "LCP, INP i CLS realnie wpływają na pozycje i konwersję. Pokazujemy, jak osiągnąć 100/100 w Lighthouse.", en: "LCP, INP and CLS genuinely affect rankings and conversion. Here's how to reach 100/100 in Lighthouse." },
    body: [
      { pl: "Szybkość strony to nie kosmetyka — to czynnik rankingowy i pierwszy filtr, który decyduje, czy użytkownik zostanie. Wolna strona traci klientów, zanim zobaczą ofertę.", en: "Page speed is not cosmetics — it's a ranking factor and the first filter deciding whether a user stays. A slow site loses customers before they see the offer." },
      { pl: "Kluczowe metryki to LCP (czas największego elementu), INP (responsywność) i CLS (stabilność układu). Optymalizujemy obrazy do AVIF/WebP, preloadujemy element LCP i eliminujemy przesunięcia układu.", en: "The key metrics are LCP (largest element time), INP (responsiveness) and CLS (layout stability). We optimize images to AVIF/WebP, preload the LCP element and eliminate layout shifts." },
      { pl: "Efekt? Strona, która ładuje się błyskawicznie na mobile i desktopie, lepiej rankuje i więcej sprzedaje.", en: "The result? A site that loads instantly on mobile and desktop, ranks better and sells more." },
    ],
  },
  {
    slug: "seo-lokalne-male-firmy",
    image: "seo",
    date: "2026-06-04",
    category: { pl: "SEO", en: "SEO" },
    title: { pl: "SEO lokalne dla małych firm — od czego zacząć", en: "Local SEO for small businesses — where to start" },
    excerpt: { pl: "Wizytówka Google, spójne NAP i opinie często dają szybszy zwrot niż walka o frazy ogólnokrajowe.", en: "Google Business Profile, consistent NAP and reviews often pay off faster than fighting for nationwide keywords." },
    body: [
      { pl: "Dla firmy lokalnej najważniejsza jest widoczność w okolicy: Mapy Google, wizytówka i katalogi branżowe. To tam trafia klient, zanim zobaczy stronę.", en: "For a local business, area visibility matters most: Google Maps, the business profile and industry directories. That's where customers land before seeing your site." },
      { pl: "Zacznij od ujednolicenia danych NAP (nazwa, adres, telefon) we wszystkich źródłach — rozbieżności obniżają zaufanie Google.", en: "Start by unifying NAP data (name, address, phone) across all sources — inconsistencies lower Google's trust." },
      { pl: "Następnie optymalizuj Wizytówkę Google i systematycznie zbieraj opinie. To najtańszy i najszybszy sygnał rankingowy w SEO lokalnym.", en: "Then optimize your Google Business Profile and collect reviews consistently. It's the cheapest and fastest ranking signal in local SEO." },
    ],
  },
  {
    slug: "agenci-ai-n8n-praktyka",
    image: "agenci-ai-n8n",
    date: "2026-05-28",
    category: { pl: "Automatyzacje AI", en: "AI Automation" },
    title: { pl: "Agenci AI w n8n — automatyzacja bez vendor lock-in", en: "AI agents in n8n — automation without vendor lock-in" },
    excerpt: { pl: "Self-hosted agenci AI łączą modele językowe z Twoimi narzędziami, zachowując pełną kontrolę nad danymi.", en: "Self-hosted AI agents connect language models with your tools while keeping full control over data." },
    body: [
      { pl: "n8n to otwarta platforma automatyzacji, którą można hostować u siebie. W połączeniu z modelami AI pozwala budować agentów reagujących na zdarzenia w firmie.", en: "n8n is an open automation platform you can self-host. Combined with AI models, it lets you build agents that react to events in your company." },
      { pl: "Przykład: agent odbiera zapytanie mailem, klasyfikuje je, wyszukuje dane w bazie wiedzy i przygotowuje wstępną odpowiedź do akceptacji.", en: "Example: an agent receives an email inquiry, classifies it, looks up data in a knowledge base and drafts a reply for approval." },
      { pl: "Największa zaleta to brak vendor lock-in i zgodność z RODO — dane zostają na Twoich serwerach.", en: "The biggest advantage is no vendor lock-in and GDPR compliance — data stays on your servers." },
    ],
  },
  {
    slug: "nis2-co-musisz-wiedziec",
    image: "cyberbezpieczenstwo",
    date: "2026-05-20",
    category: { pl: "Cyberbezpieczeństwo", en: "Cybersecurity" },
    title: { pl: "NIS2 — co musi wiedzieć średnia firma", en: "NIS2 — what a mid-sized company must know" },
    excerpt: { pl: "Dyrektywa NIS2 obejmuje znacznie szerszy krąg firm niż wcześniej. Sprawdź, czy dotyczy Twojej działalności.", en: "The NIS2 directive covers far more companies than before. Check whether it applies to your business." },
    body: [
      { pl: "NIS2 rozszerza obowiązki w zakresie cyberbezpieczeństwa na wiele sektorów i ich dostawców. Kary za brak zgodności są dotkliwe.", en: "NIS2 extends cybersecurity obligations to many sectors and their suppliers. Penalties for non-compliance are severe." },
      { pl: "Podstawą jest audyt: ustalenie, czy i w jakim zakresie wymogi dotyczą firmy, oraz lista braków do uzupełnienia.", en: "The foundation is an audit: determining whether and how the requirements apply, plus a gap list to address." },
      { pl: "Potem wdrażamy procedury, kopie zapasowe, monitoring i reagowanie na incydenty — technicznie i organizacyjnie.", en: "Then we implement procedures, backups, monitoring and incident response — technically and organizationally." },
    ],
  },
  {
    slug: "ile-kosztuje-strona-www",
    image: "strony-internetowe",
    date: "2026-05-12",
    category: { pl: "Strony internetowe", en: "Websites" },
    title: { pl: "Ile kosztuje strona internetowa w 2026", en: "How much a website costs in 2026" },
    excerpt: { pl: "Od landing page po sklep i aplikację — co wpływa na cenę i jak nie przepłacić za wtyczkowy balast.", en: "From a landing page to a store and app — what drives the price and how not to overpay for plugin bloat." },
    body: [
      { pl: "Cena strony zależy od zakresu: liczby podstron, integracji, sprzedaży online i wymagań co do wydajności.", en: "A site's price depends on scope: number of pages, integrations, online sales and performance requirements." },
      { pl: "Lekki landing page powstaje w 1–2 tygodnie, rozbudowana strona firmowa w kilka tygodni, a sklep lub aplikacja to projekt na 6–12 tygodni.", en: "A lightweight landing page takes 1–2 weeks, a full company site a few weeks, and a store or app is a 6–12 week project." },
      { pl: "Warto inwestować w czysty kod i SEO od startu — to taniej niż naprawianie wolnej strony po roku.", en: "It pays to invest in clean code and SEO from the start — cheaper than fixing a slow site a year later." },
    ],
  },
  {
    slug: "katalogi-firm-nap-spojnosc",
    image: "katalogi-firm",
    date: "2026-05-05",
    category: { pl: "Katalogi firm", en: "Business Directories" },
    title: { pl: "Spójność NAP — niedoceniany filar widoczności", en: "NAP consistency — an underrated visibility pillar" },
    excerpt: { pl: "Jeden zły numer telefonu w katalogu potrafi obniżyć pozycję lokalną. Pokazujemy, jak to uporządkować.", en: "One wrong phone number in a directory can hurt local ranking. Here's how to fix it." },
    body: [
      { pl: "NAP to nazwa, adres i telefon. Gdy różnią się między katalogami, Google traci pewność, które dane są prawdziwe.", en: "NAP stands for name, address and phone. When they differ between directories, Google loses confidence about which data is true." },
      { pl: "Ujednolicenie NAP w całym internecie to jeden z najsilniejszych sygnałów rankingowych w SEO lokalnym — i często najtańszy.", en: "Unifying NAP across the web is one of the strongest ranking signals in local SEO — and often the cheapest." },
      { pl: "Dystrybucja do katalogów i własny katalog firm dają stabilną sieć cytowań wspierającą widoczność.", en: "Directory distribution and an owned business directory provide a stable citation network supporting visibility." },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
