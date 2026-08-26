// Oznaczenie pochodzenia zdjęcia — warstwa wtapiana w plik plus opis w metadanych.
//
// Podstawa: art. 50 rozporządzenia (UE) 2024/1689. Obowiązek oznaczenia
// czytelnego maszynowo ciąży na DOSTAWCY modelu, nie na nas — sprawdzone
// w trzech niezależnych analizach (2026-08-26). Znak jest tu mimo to, świadomie:
// plik żyje własnym życiem, gdy ktoś go pobierze albo poda dalej, a wtedy warstwa
// nakładana przez stronę (`ZnakAI.tsx`) już z nim nie idzie.
//
// 🔴 STRONA: znak wtapiany w plik stoi po PRAWEJ. Warstwa strony stoi po LEWEJ.
// Rozdzielenie jest celowe — gdyby oba wypadały w tym samym rogu, na zdjęciu
// pokazanym w całości nachodziłyby na siebie.
//
// Kształt: skrót „AI" wielkimi literami jako główny element wizualny — tego
// wymaga Kodeks Praktyk Komisji Europejskiej „on Transparency of AI-Generated
// Content" (10.06.2026), Środek 1.1 lit. a. Sam symbol nie spełnia specyfikacji.
// Bez prostokątnego tła: czytelność daje cień, tak jak w oficjalnych ikonach UE
// wydanych m.in. w wariancie „white with 50% transparency".

/** Wysokość znaku w stosunku do wysokości kadru — skaluje się z obrazem. */
const UDZIAL_WYSOKOSCI = 0.038;
const MIN_WYSOKOSC = 13;
const MAX_WYSOKOSC = 26;

/**
 * Buduje nakładkę SVG ze znakiem „✦ AI" w prawym dolnym rogu kadru.
 *
 * @param szerokosc - szerokość wariantu obrazu w pikselach
 * @param wysokosc - wysokość wariantu obrazu w pikselach
 * @returns bufor SVG w rozmiarze całego kadru, do złożenia przez `sharp`
 */
export function znakAI(szerokosc, wysokosc) {
  const h = Math.round(
    Math.min(MAX_WYSOKOSC, Math.max(MIN_WYSOKOSC, wysokosc * UDZIAL_WYSOKOSCI)),
  );
  const margines = Math.round(h * 0.9);
  const rozmiarTekstu = Math.round(h * 0.78);
  const ikonaR = h * 0.36;
  // Szerokość bloku znaku: ikona, odstęp i dwie litery.
  const szerokoscZnaku = Math.round(ikonaR * 2 + h * 0.4 + rozmiarTekstu * 1.5);
  const x = szerokosc - szerokoscZnaku - margines;
  const y = wysokosc - h - margines;
  const cx = ikonaR;
  const cy = h / 2;

  return Buffer.from(`<svg width="${szerokosc}" height="${wysokosc}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="cien" x="-50%" y="-50%" width="200%" height="200%">
      <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#101319" flood-opacity="0.55"/>
      <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#101319" flood-opacity="0.4"/>
    </filter>
  </defs>
  <g transform="translate(${x}, ${y})" filter="url(#cien)" fill="#ffffff" fill-opacity="0.85">
    <path d="M ${cx} ${cy - ikonaR}
             Q ${cx + ikonaR * 0.22} ${cy - ikonaR * 0.22} ${cx + ikonaR} ${cy}
             Q ${cx + ikonaR * 0.22} ${cy + ikonaR * 0.22} ${cx} ${cy + ikonaR}
             Q ${cx - ikonaR * 0.22} ${cy + ikonaR * 0.22} ${cx - ikonaR} ${cy}
             Q ${cx - ikonaR * 0.22} ${cy - ikonaR * 0.22} ${cx} ${cy - ikonaR} Z"/>
    <text x="${ikonaR * 2 + h * 0.4}" y="${cy}" dominant-baseline="central"
          font-family="Helvetica, Arial, sans-serif" font-size="${rozmiarTekstu}"
          font-weight="500" letter-spacing="${rozmiarTekstu * 0.12}">AI</text>
  </g>
</svg>`);
}

/** Opis do metadanych pliku — oznaczenie czytelne maszynowo. */
export const OPIS_AI =
  "Obraz wygenerowany przez system sztucznej inteligencji (FLUX 1.1 Pro Ultra). " +
  "Oznaczenie zgodne z art. 50 rozporządzenia UE 2024/1689 (akt o sztucznej inteligencji).";
