// Oznaczenie pochodzenia zdjęcia — warstwa czytelna maszynowo.
//
// Opis wpisywany w metadane każdego wariantu zdjęcia (pola EXIF).
//
// Podstawa: art. 50 rozporządzenia UE 2024/1689. Obowiązek oznaczenia
// czytelnego maszynowo ciąży na DOSTAWCY modelu, nie na nas — sprawdzone
// w trzech niezależnych analizach (2026-08-26). Opis zostaje mimo to: kosztuje
// kilkadziesiąt bajtów, a mówi wprost, skąd plik pochodzi, gdyby trafił poza
// stronę. Znak WIDOCZNY nakłada strona, nie ten potok — patrz ZnakAI.tsx.

/** Opis do metadanych pliku — oznaczenie czytelne maszynowo (art. 50 ust. 2). */
export const OPIS_AI =
  "Obraz wygenerowany przez system sztucznej inteligencji (FLUX 1.1 Pro Ultra). " +
  "Oznaczenie zgodne z art. 50 rozporządzenia UE 2024/1689 (akt o sztucznej inteligencji).";
