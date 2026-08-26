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
}

export function Postac({
  slug,
  sizes,
  className = "",
  odbij = false,
  znakCiemny = true,
}: PostacProps) {
  const zestaw = (rozszerzenie: string) =>
    SZEROKOSCI.map((w) => `/images/postacie/${slug}-${w}.${rozszerzenie} ${w}w`).join(", ");

  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      <picture>
        <source type="image/avif" srcSet={zestaw("avif")} sizes={sizes} />
        <source type="image/webp" srcSet={zestaw("webp")} sizes={sizes} />
        <img
          src={`/images/postacie/${slug}.png`}
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          className={`h-full w-full object-contain object-bottom ${odbij ? "-scale-x-100" : ""}`}
        />
      </picture>

      <ZnakAI ciemny={znakCiemny} />
    </div>
  );
}
