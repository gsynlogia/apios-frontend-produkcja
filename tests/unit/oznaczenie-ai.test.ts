import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
// @ts-expect-error — narzędzie buildowe jest zwykłym modułem ESM bez deklaracji typów.
import { OPIS_AI, znakAI } from "../../tools/watermark.mjs";

/**
 * Oznaczenie treści wytworzonych przez AI — art. 50 rozporządzenia UE 2024/1689.
 *
 * Przepis wymaga DWÓCH rzeczy naraz i te testy pilnują obu:
 *   1) znaku widocznego dla odbiorcy — plakietka wtapiana w każdy wariant zdjęcia,
 *   2) oznaczenia czytelnego maszynowo — opis zapisany w metadanych pliku.
 *
 * Bez nich serwis od 2 sierpnia 2026 publikowałby materiały AI bez ujawnienia.
 */

const KATALOG_ZDJEC = path.join(process.cwd(), "public", "images", "hero");

describe("znakAI — widoczne oznaczenie zdjęcia", () => {
  it("powinien postawić plakietkę w LEWYM dolnym rogu kadru", () => {
    const svg = znakAI(1280, 720).toString();
    const [, x, y] = /translate\((\d+), (\d+)\)/.exec(svg) ?? [];

    // Lewa krawędź: odsunięcie od zera mieści się w marginesie, nie w połowie kadru.
    expect(Number(x)).toBeLessThan(1280 * 0.1);
    // Dolna krawędź: znak siedzi w ostatniej ćwiartce wysokości.
    expect(Number(y)).toBeGreaterThan(720 * 0.75);
  });

  it("powinien skalować znak razem z kadrem", () => {
    const maly = /height="(\d+)" rx=/.exec(znakAI(768, 432).toString())?.[1];
    const duzy = /height="(\d+)" rx=/.exec(znakAI(1920, 1080).toString())?.[1];

    expect(Number(duzy)).toBeGreaterThan(Number(maly));
  });

  it("powinien skrócić podpis na wąskim kadrze, żeby nie zajął połowy zdjęcia", () => {
    expect(znakAI(1280, 720).toString()).toContain("Wygenerowano przez AI");
    expect(znakAI(640, 360).toString()).toContain(">AI<");
  });
});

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
