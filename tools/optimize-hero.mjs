// Narzędzie buildowe: pre-generacja zoptymalizowanych wariantów obrazów hero.
//
// Powód obecności: produkcyjny VPS (4 vCore) nie nadążał z konwersją AVIF on-demand
// przez next/image dla źródłowych JPG 2752×1536 (timeout >40 s, panel hero pozostawał
// szary). Rozwiązanie: generujemy statyczne AVIF/WebP/JPG w kilku szerokościach RAZ
// (lokalnie), a aplikacja serwuje je natywnym <picture> bez optymalizacji w runtime.
//
// Użycie: node tools/optimize-hero.mjs
// Wejście: assets/hero-src/slide-<slug>.jpg (oryginały 2752×1536, poza public/)
// Wyjście: public/images/hero/slide-<slug>-<w>.{avif,webp} + slide-<slug>.jpg (fallback 1600w)
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { OPIS_AI, znakAI } from "./watermark.mjs";

const HERO_DIR = "public/images/hero";
const SRC_DIR = "assets/hero-src";
// Wariant 1024 jest tu po to, żeby telefon o gęstym ekranie nie musiał dekodować
// obrazu 1280 px dla kafelka szerokiego na ~370 punktów. Dekodowanie AVIF jest
// kosztowne: 1280×716 to 916 tys. pikseli i na dławionym procesorze 1,7 s zwłoki
// między pobraniem pliku a jego pokazaniem (pomiar 2026-07-30).
const WIDTHS = [768, 1024, 1280, 1920];
// Jakość AVIF zależna od szerokości wariantu. Warianty do 768 px trafiają
// wyłącznie na telefony, gdzie zdjęcie jest tłem kafla, a nie treścią — i gdzie
// każdy kilobajt opóźnia wyświetlenie strony (pomiar: siedem kafli na /oferta
// to 102 kB samych zdjęć i LCP 2,7 s). Warianty szerokie zachowują 55, bo one
// idą pod tekst w sekcjach otwierających, gdzie widać każdy artefakt.
const AVIF_Q_MALE = 42;
const AVIF_Q_DUZE = 55;
const PROG_MALEGO_WARIANTU = 768;
const WEBP_Q = 80;
const JPG_Q = 80;

const files = (await readdir(SRC_DIR)).filter((f) => /\.(jpe?g|png)$/i.test(f));
if (files.length === 0) {
  console.error(`Brak plików źródłowych w ${SRC_DIR}`);
  process.exit(1);
}

await mkdir(HERO_DIR, { recursive: true });
let total = 0;

for (const file of files) {
  const slug = file.replace(/\.(jpe?g|png)$/i, "");
  const src = path.join(SRC_DIR, file);
  const meta = await sharp(src).metadata();
  console.log(`\n${slug} (źródło ${meta.width}×${meta.height})`);

  for (const w of WIDTHS) {
    // Znak wtapiamy w KAŻDY wariant, po PRAWEJ stronie kadru. Strona nakłada
    // dodatkowo własny znak po lewej (`src/components/ZnakAI.tsx`) — rozdzielenie
    // stron sprawia, że na zdjęciu pokazanym w całości oba nie nachodzą na siebie.
    // Znak w pliku jest po to, żeby oznaczenie zostało przy obrazie także wtedy,
    // gdy ktoś pobierze go i poda dalej poza stroną.
    // Szerokość docelowa nie może przekroczyć źródła: `withoutEnlargement`
    // nie powiększa obrazu, więc przy węższym oryginale (portrety 3:4) znak
    // zbudowany na żądaną szerokość byłby większy niż kadr i sharp odmawia.
    const szerokosc = Math.min(w, meta.width);
    const wysokosc = Math.round((szerokosc * meta.height) / meta.width);
    const base = sharp(src)
      .resize(w, null, { withoutEnlargement: true })
      .composite([{ input: znakAI(szerokosc, wysokosc), top: 0, left: 0 }])
      .withMetadata({ exif: { IFD0: { ImageDescription: OPIS_AI, Copyright: OPIS_AI } } });
    const avifPath = path.join(HERO_DIR, `${slug}-${w}.avif`);
    const webpPath = path.join(HERO_DIR, `${slug}-${w}.webp`);
    const jakosc = w <= PROG_MALEGO_WARIANTU ? AVIF_Q_MALE : AVIF_Q_DUZE;
    const a = await base.clone().avif({ quality: jakosc, effort: 6 }).toFile(avifPath);
    const wp = await base.clone().webp({ quality: WEBP_Q }).toFile(webpPath);
    total += 2;
    console.log(`  ${w}w  avif ${Math.round(a.size / 1024)}KB | webp ${Math.round(wp.size / 1024)}KB`);
  }

  // Fallback JPG 1600w (dla przeglądarek bez AVIF/WebP — margines).
  const jpgPath = path.join(HERO_DIR, `${slug}.jpg`);
  const szerokoscJpg = Math.min(1600, meta.width);
  const wysokoscJpg = Math.round((szerokoscJpg * meta.height) / meta.width);
  const j = await sharp(src)
    .resize(1600, null, { withoutEnlargement: true })
    .composite([{ input: znakAI(szerokoscJpg, wysokoscJpg), top: 0, left: 0 }])
    .withMetadata({ exif: { IFD0: { ImageDescription: OPIS_AI, Copyright: OPIS_AI } } })
    .jpeg({ quality: JPG_Q, mozjpeg: true })
    .toFile(jpgPath);
  total += 1;
  console.log(`  fallback jpg 1600w ${Math.round(j.size / 1024)}KB`);
}

console.log(`\nGotowe — wygenerowano ${total} plików w ${HERO_DIR}`);
