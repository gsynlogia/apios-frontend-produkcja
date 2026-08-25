import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { OPIS_AI } from "../../tools/watermark.mjs";

/**
 * Oznaczenie pochodzenia zdjęć — warstwa czytelna maszynowo.
 *
 * Każdy wariant obrazu niesie w metadanych opis mówiący, że powstał w systemie
 * AI. Znak WIDOCZNY nakłada strona (`ZnakAI.tsx`) i pilnują go testy E2E —
 * wtapiany w plik wypadał poza kadr przy przycięciu i zmieniał wielkość razem
 * z wariantem obrazu.
 */

const KATALOG_ZDJEC = path.join(process.cwd(), "public", "images", "hero");

describe("Metadane zdjęć — oznaczenie czytelne maszynowo", () => {
  const pliki = readdirSync(KATALOG_ZDJEC).filter((nazwa) => nazwa.endsWith(".webp") || nazwa.endsWith(".avif") || nazwa.endsWith(".jpg"));

  it("powinien znaleźć warianty zdjęć do sprawdzenia", () => {
    expect(pliki.length).toBeGreaterThan(0);
  });

  it.each(pliki)("%s niesie opis pochodzenia w metadanych", (nazwa) => {
    // Opis szukany w surowych bajtach: EXIF trzyma go jako zwykły napis,
    // więc nie trzeba wciągać do testów całej biblioteki do odczytu obrazów.
    const bajty = readFileSync(path.join(KATALOG_ZDJEC, nazwa)).toString("latin1");
    expect(bajty).toContain(OPIS_AI.slice(0, 60));
  });
});
