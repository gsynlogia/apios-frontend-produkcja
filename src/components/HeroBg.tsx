import type { CSSProperties } from "react";
import ReactDOM from "react-dom";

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
}

// Szerokości muszą odpowiadać WIDTHS w tools/optimize-hero.mjs.
const WIDTHS = [768, 1024, 1280, 1920] as const;
// Proporcje źródła 2752×1536 (≈16:9) — dla atrybutów width/height (a11y, brak CLS).
const IMG_W = 1600;
const IMG_H = 894;

export function HeroBg({ slug, alt, priority = false, loading = "lazy", sizes, className = "", style }: HeroBgProps) {
  const srcSet = (ext: string) => WIDTHS.map((w) => `/images/hero/slide-${slug}-${w}.${ext} ${w}w`).join(", ");

  // LCP: preload obrazu (AVIF srcset) do <head> — React 19 hoistuje to podczas SSR,
  // więc przeglądarka odkrywa LCP równolegle z CSS zamiast dopiero po parsowaniu DOM.
  if (priority) {
    ReactDOM.preload(`/images/hero/slide-${slug}-1280.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet: srcSet("avif"),
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  return (
    <picture>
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
  );
}
