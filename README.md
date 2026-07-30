# APIOS — frontend

Strona firmowa APIOS. Statyczny frontend (bez backendu, bez panelu klienta).

**Obszary usług:** SEO · katalogi firm · narzędzia marketingowe (SEO + social media) · automatyzacje AI · agenci AI z n8n.

## Stack
- Next.js 16 (App Router, Turbopack) · React 19
- Tailwind CSS v4 · lucide-react
- next-intl (PL bez prefiksu, `/en/`) — routing locale; teksty UI w `src/content/ui.ts`
- Marka **monochrom**: ink `#0a0e1a` + biel, bez kolorów akcentowych, bez gradientów; przyciski outline
- Tryb jasny/ciemny/systemowy — własny `ThemeProvider` (`src/contexts/ThemeContext.tsx`)
- Czcionka nagłówków/menu sterowana ENV `NEXT_PUBLIC_DISPLAY_FONT` (`apios|jura|quicksand|comfortaa|questrial`, self-hosted w `public/fonts/`)

## Uruchomienie
```bash
npm install
npm run dev      # http://localhost:3040
# lub produkcyjnie:
npm run build && npm start
```

## Struktura treści (bilingwalna pl/en)
- `src/content/offers/*.ts` — 5 ofert (typ `Offer` z `src/content/types.ts`), indeks w `offers/index.ts`
- `src/content/home.ts` — hero, statystyki, „dlaczego", proces
- `src/content/site.ts` — dane firmy, nawigacja, stopka (PLACEHOLDERY: telefon/e-mail/adres/NIP)
- `src/content/ui.ts` — słownik UI (chrome)

## Strony
`/` · `/oferta` · `/oferta/[slug]` (seo, katalogi-firm, narzedzia-marketingowe, automatyzacje-ai, agenci-ai-n8n) · `/o-nas` · `/kontakt` · `/polityka-prywatnosci` · `/regulamin` · `/mapa-strony`

## Deploy
- **Lokalnie:** `npm run dev` (port 3040).
- **Publicznie:** https://apios.synlogia.dev — Docker (obraz z `Dockerfile`) + Caddy (HTTPS Let's Encrypt) na VPS OVH. Każda zmiana w projekcie musi być widoczna lokalnie **oraz** na tym adresie.

## Do podmiany przed produkcją
- Dane firmy w `src/content/site.ts`.
- Formularz kontaktu (`src/components/Contact.tsx`) — v1 używa `mailto:`; podłącz realny endpoint/SMTP.
- Treść polityki prywatności i regulaminu — wzór do weryfikacji prawnej.
- `/font` — tymczasowa strona testu czcionki, do usunięcia po wyborze.
