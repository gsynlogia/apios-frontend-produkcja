import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { OPIS_AI, znakAI } from "../../tools/watermark.mjs";

/**
 * Oznaczenie pochodzenia zdjęć — dwie warstwy w samym pliku.
 *
 * Każdy wariant obrazu niesie znak wtopiony w kadr oraz opis w metadanych.
 * Trzecia warstwa — znak nakładany przez stronę — pilnowana jest testami E2E.
 *
 * 🔴 Znak w pliku stoi po PRAWEJ, znak strony po LEWEJ. Gdyby oba wypadały
 * w tym samym rogu, na zdjęciu pokazanym w całości nachodziłyby na siebie.
 */

describe("znakAI — znak wtapiany w plik", () => {
  it("powinien stać po PRAWEJ stronie kadru", () => {
    const svg = znakAI(1280, 720).toString();
    const [, x] = /translate\((\d+),/.exec(svg) ?? [];

    // Prawa połowa kadru — lewa należy do znaku nakładanego przez stronę.
    expect(Number(x)).toBeGreaterThan(1280 / 2);
  });

  it("powinien stać przy DOLNEJ krawędzi kadru", () => {
    const svg = znakAI(1280, 720).toString();
    const [, y] = /translate\(\d+, (\d+)\)/.exec(svg) ?? [];

    expect(Number(y)).toBeGreaterThan(720 * 0.85);
  });

  it("powinien nieść skrót AI wielkimi literami", () => {
    // Kodeks Praktyk Komisji Europejskiej, Środek 1.1 lit. a: to skrót „AI"
    // ma być głównym elementem wizualnym znaku. Sam symbol nie wystarcza.
    expect(znakAI(1280, 720).toString()).toContain(">AI</text>");
  });

  it("powinien być bez własnego tła, z cieniem dla czytelności", () => {
    const svg = znakAI(1280, 720).toString();

    expect(svg).not.toContain("<rect");
    expect(svg).toContain("feDropShadow");
  });

  it("powinien skalować się razem z kadrem", () => {
    const maly = /font-size="(\d+)"/.exec(znakAI(768, 432).toString())?.[1];
    const duzy = /font-size="(\d+)"/.exec(znakAI(1920, 1080).toString())?.[1];

    expect(Number(duzy)).toBeGreaterThan(Number(maly));
  });
});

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
