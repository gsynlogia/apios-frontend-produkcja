import { cn } from "@/lib/utils";
import { WERSJA } from "@/lib/wersja";
import { ZnakAI } from "./ZnakAI";

/**
 * Postać wycięta z tła, wkomponowana w treść strony.
 *
 * Powód obecności: zdjęcie w ramce zawsze czyta się jak ilustracja doklejona
 * obok tekstu. Postać bez tła stoi W stronie — wskazuje formularz, macha na
 * powitanie, pokazuje liczbę. To ona zamienia katalog usług w miejsce, gdzie
 * ktoś do kogoś mówi.
 *
 * Pliki mają kanał przezroczystości, więc idą osobnym potokiem
 * (`tools/postacie.mjs`), a nie tym od zdjęć w kadrach.
 *
 * 🔴 Postać jest OZDOBĄ, nie treścią: `alt` zostaje pusty, a element znika
 * przed czytnikiem ekranu. Osoba, która słucha strony, nie ma powodu wysłuchiwać
 * opisu machającej ręki. Znak „AI" zostaje widoczny, bo dotyczy tego, co widać.
 */

/** Szerokości muszą odpowiadać SZEROKOSCI w tools/postacie.mjs. */
const SZEROKOSCI = [420, 640, 900] as const;

export interface PostacProps {
  /** Nazwa pliku bez rozszerzenia, np. „wskazuje-prawo". */
  slug: string;
  /** Atrybut `sizes` dopasowany do miejsca w układzie. */
  sizes: string;
  className?: string;
  /** Odbicie lustrzane — gdy postać ma wskazywać w drugą stronę. */
  odbij?: boolean;
  /** Znak AI w wariancie ciemnym — gdy postać stoi na jasnym tle. */
  znakCiemny?: boolean;
  /**
   * Do której krawędzi rysunek się przykleja.
   *
   * Rysunek jest węższy niż kolumna, w której stoi, więc `object-contain`
   * zostawia po bokach puste marginesy. Bez wskazania krawędzi postać wisi
   * pośrodku pustki, a znak AI ląduje obok niej zamiast na niej.
   */
  krawedz?: "prawa" | "lewa" | "srodek";
}

export function Postac({
  slug,
  sizes,
  className = "",
  odbij = false,
  znakCiemny = true,
  krawedz = "srodek",
}: PostacProps) {
  const przyleganie =
    krawedz === "prawa" ? "object-right-bottom" : krawedz === "lewa" ? "object-left-bottom" : "object-bottom";

  // Odbicie lustrzane obraca cały element razem z rysunkiem, więc strona,
  // przy której rysunek stoi WIZUALNIE, jest przeciwna do zadanej krawędzi.
  // Znak musi iść za rysunkiem — inaczej wisi w pustym marginesie obok postaci.
  const stronaRysunku = krawedz === "srodek" ? "lewa" : krawedz;
  const stronaZnaku = odbij
    ? (stronaRysunku === "lewa" ? "prawa" : "lewa")
    : stronaRysunku;
  const zestaw = (rozszerzenie: string) =>
    SZEROKOSCI.map((w) => `/images/postacie/${slug}-${w}.${rozszerzenie}?v=${WERSJA} ${w}w`).join(", ");

  return (
    // `cn` zamiast sklejenia napisów: „relative" jest tu tylko układem
    // odniesienia dla znaku AI, a wywołujący bywa, że potrzebuje „absolute".
    // Przy zwykłym sklejeniu obie klasy trafiały do atrybutu i o wyniku
    // decydowała kolejność w arkuszu Tailwinda — wygrywało „relative",
    // przez co pozycjonowanie zadane z zewnątrz nie działało w ogóle.
    <div aria-hidden="true" className={cn("relative", className)}>
      <picture>
        <source type="image/avif" srcSet={zestaw("avif")} sizes={sizes} />
        <source type="image/webp" srcSet={zestaw("webp")} sizes={sizes} />
        <img
          src={`/images/postacie/${slug}.png?v=${WERSJA}`}
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className={`h-full w-full object-contain ${przyleganie} ${odbij ? "-scale-x-100" : ""}`}
        />
      </picture>

      <ZnakAI ciemny={znakCiemny} strona={stronaZnaku} />
    </div>
  );
}
