// Znak informujący, że zdjęcie powstało z użyciem sztucznej inteligencji.
//
// Podstawa: art. 50 aktu o sztucznej inteligencji (rozporządzenie UE 2024/1689),
// obowiązujący od 2 sierpnia 2026. Przepis wymaga DWÓCH rzeczy naraz:
//   1) oznaczenia czytelnego maszynowo — u nas metadane zapisywane w pliku
//      przez tools/optimize-hero.mjs (pola XMP/EXIF),
//   2) oznaczenia widocznego dla odbiorcy — czyli tego znaku.
//
// Umiejscowienie: LEWY dolny róg. Google znakuje prawy dolny, więc nasz stoi
// po przeciwnej stronie — nie da się go pomylić z cudzym oznaczeniem.
//
// Znak jest celowo powściągliwy: półprzezroczysta plakietka w granacie marki,
// czytelna na jasnym i na ciemnym zdjęciu, ale nie przykuwa wzroku jako pierwsza.
// Nachalny znak psułby fotografię, a przepis wymaga czytelności, nie krzyku.

/** Wysokość plakietki w stosunku do wysokości zdjęcia — znak skaluje się z kadrem. */
const UDZIAL_WYSOKOSCI = 0.058;
const MIN_WYSOKOSC = 18;
const MAX_WYSOKOSC = 34;

/**
 * Buduje nakładkę SVG ze znakiem „AI".
 *
 * Ikona to czteroramienna iskra — znak umownie kojarzony z generowaniem treści
 * przez model. Obok skrót „AI” i, gdy szerokość na to pozwala, pełny podpis.
 */
export function znakAI(szerokosc, wysokosc) {
  const h = Math.round(
    Math.min(MAX_WYSOKOSC, Math.max(MIN_WYSOKOSC, wysokosc * UDZIAL_WYSOKOSCI)),
  );
  const margines = Math.round(h * 0.6);
  const pelnyPodpis = szerokosc >= 900;
  const tekst = pelnyPodpis ? "Wygenerowano przez AI" : "AI";
  const rozmiarTekstu = Math.round(h * 0.46);
  // Szerokość plakietki liczona z długości napisu — inaczej przy dłuższym
  // podpisie tekst wychodziłby poza tło.
  const szerokoscPlakietki = Math.round(h * 1.5 + tekst.length * rozmiarTekstu * 0.56);
  const y = wysokosc - h - margines;
  const promien = Math.round(h / 2);
  const ikonaR = h * 0.3;
  const cx = h * 0.78;
  const cy = h / 2;

  return Buffer.from(`<svg width="${szerokosc}" height="${wysokosc}" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(${margines}, ${y})">
    <rect width="${szerokoscPlakietki}" height="${h}" rx="${promien}"
          fill="#101f4a" fill-opacity="0.72"/>
    <path d="M ${cx} ${cy - ikonaR}
             Q ${cx + ikonaR * 0.22} ${cy - ikonaR * 0.22} ${cx + ikonaR} ${cy}
             Q ${cx + ikonaR * 0.22} ${cy + ikonaR * 0.22} ${cx} ${cy + ikonaR}
             Q ${cx - ikonaR * 0.22} ${cy + ikonaR * 0.22} ${cx - ikonaR} ${cy}
             Q ${cx - ikonaR * 0.22} ${cy - ikonaR * 0.22} ${cx} ${cy - ikonaR} Z"
          fill="#ffffff" fill-opacity="0.95"/>
    <text x="${h * 1.28}" y="${cy}" dominant-baseline="central"
          font-family="Helvetica, Arial, sans-serif" font-size="${rozmiarTekstu}"
          font-weight="500" fill="#ffffff" fill-opacity="0.95"
          letter-spacing="${rozmiarTekstu * 0.04}">${tekst}</text>
  </g>
</svg>`);
}

/** Opis do metadanych pliku — oznaczenie czytelne maszynowo (art. 50 ust. 2). */
export const OPIS_AI =
  "Obraz wygenerowany przez system sztucznej inteligencji (FLUX 1.1 Pro Ultra). " +
  "Oznaczenie zgodne z art. 50 rozporządzenia UE 2024/1689 (akt o sztucznej inteligencji).";
