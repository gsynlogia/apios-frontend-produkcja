import type { CSSProperties } from "react";
import { ZnakAI } from "./ZnakAI";

/**
 * Tło hero jako natywny `<picture>` z pre-generowanymi wariantami AVIF/WebP/JPG.
 *
 * Powód obecności: produkcyjny VPS (4 vCore) nie nadążał z konwersją AVIF on-demand
 * przez next/image dla dużych źródeł (timeout >40 s → panel hero był szary). Statyczne
 * warianty (tools/optimize-hero.mjs) serwowane są bez optymalizacji w runtime — VPS
 * tylko oddaje gotowy plik. Wzorzec: Strategy (przeglądarka wybiera najlepszy format
 * z `<source>` po `type`), responsywność przez `srcset`/`sizes`.
 */
interface HeroBgProps {
  /** Slug obrazu (np. "seo") — plik w public/images/hero/ to `slide-<slug>-<w>.<ext>`. */
  slug: string;
  alt: string;
  /** Pierwszy/LCP obraz — ładowany eager z wysokim priorytetem. */
  priority?: boolean;
  /**
   * Tryb ładowania dla obrazów nie-priority. "eager" dla paneli widocznych w
   * viewport od startu (desktop accordion), "lazy" (domyślnie) dla ukrytych (mobile).
   */
  loading?: "eager" | "lazy";
  /** Atrybut `sizes` dla srcset (dopasowanie do realnej szerokości w layoutcie). */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /**
   * Znak informujący, że zdjęcie powstało z użyciem AI.
   *
   * Wyłączany tylko tam, gdzie zdjęcie jest samą fakturą tła pod ciemną
   * powłoką i nie da się go wziąć za dokumentalną fotografię (pas wezwania
   * do działania). Wszędzie indziej znak zostaje.
   */
  znak?: boolean;
  /** Strona kadru, przy której stoi znak AI. Patrz `ZnakAI`. */
  znakStrona?: "lewa" | "prawa";
}

// Szerokości muszą odpowiadać WIDTHS w tools/optimize-hero.mjs.
const WIDTHS = [768, 1024, 1280, 1920] as const;
// Proporcje źródła 2752×1536 (≈16:9) — dla atrybutów width/height (a11y, brak CLS).
const IMG_W = 1600;
const IMG_H = 894;

/**
 * Atrybuty zapowiedzi obrazu w zapisie, który rozumie przeglądarka.
 *
 * Powód obecności: React wypisuje `imageSrcSet`, `imageSizes` i `fetchPriority`
 * dokładnie tak, jak je nazwiemy — wielbłądzim zapisem. HTML zna wyłącznie
 * `imagesrcset`, `imagesizes` i `fetchpriority` pisane małymi literami, więc
 * przeglądarka nie rozpoznawała takiego znacznika i **nie pobierała nic**.
 * Zapowiedź wyglądała poprawnie w źródle strony i nie robiła nic.
 * Pomiar na produkcji: obraz ruszał 501 ms po pierwszym bajcie strony.
 *
 * Rzutowanie jest tu konieczne, bo definicje typów Reacta nie znają zapisu
 * małymi literami — a to właśnie ten zapis jest poprawny w HTML.
 */
function ZAPOWIEDZ(srcSet: string, sizes: string): Record<string, string> {
  return { imagesrcset: srcSet, imagesizes: sizes, fetchpriority: "high" };
}

export function HeroBg({
  slug,
  alt,
  priority = false,
  loading = "lazy",
  sizes,
  className = "",
  style,
  znak = true,
  znakStrona = "lewa",
}: HeroBgProps) {
  const srcSet = (ext: string) => WIDTHS.map((w) => `/images/hero/slide-${slug}-${w}.${ext} ${w}w`).join(", ");

  return (
    <>
      <picture>
      {/* Zapowiedź obrazu dla przeglądarki. React 19 przenosi ten znacznik
          do nagłówka dokumentu, więc pobieranie rusza równolegle z arkuszem
          stylów, a nie dopiero po zbudowaniu drzewa strony.

          🔴 Znacznik jest wypisany wprost, a NIE przez `ReactDOM.preload`.
          Ta funkcja wypisywała nazwy atrybutów wielbłądzim zapisem
          (`imageSrcSet`, `imageSizes`, `fetchPriority`), a HTML zna wyłącznie
          zapis małymi literami. Przeglądarka nie rozpoznawała takiego wpisu
          i nie pobierała niczego — zapowiedź istniała tylko na papierze.
          Pomiar na produkcji: obraz ruszał 501 ms po pierwszym bajcie strony. */}
      {priority ? <link rel="preload" as="image" type="image/avif" {...ZAPOWIEDZ(srcSet("avif"), sizes)} /> : null}

      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/images/hero/slide-${slug}.jpg`}
        alt={alt}
        width={IMG_W}
        height={IMG_H}
        loading={priority ? "eager" : loading}
        /* Obrazy poza pierwszym ekranem dostają NAJNIŻSZY priorytet, nie
           domyślny. Powód: przeglądarka pobiera leniwe obrazy z zapasem
           ok. 1250 px poniżej krawędzi ekranu, więc na stronie z siedmioma
           kaflami startowało dziewięć pobrań naraz. Obraz decydujący o czasie
           wyświetlenia treści dzielił z nimi pasmo i zamiast 0,6 s ładował się
           1,9 s (pomiar na produkcji: wynik 96 zamiast 100). */
        fetchPriority={priority ? "high" : "low"}
        decoding={priority ? "auto" : "async"}
        className={`absolute inset-0 h-full w-full object-cover object-center ${className}`}
        style={style}
      />
      </picture>
      {znak ? <ZnakAI strona={znakStrona} /> : null}
    </>
  );
}
