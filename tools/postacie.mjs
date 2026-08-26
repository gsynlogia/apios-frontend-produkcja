// Narzędzie buildowe: postacie wycięte z tła, do wkomponowania w treść strony.
//
// Powód obecności: zdjęcie w prostokątnej ramce zawsze wygląda jak ilustracja
// doklejona do tekstu. Postać bez tła stoi W stronie — może wskazywać ręką
// formularz, opierać się o kafel, pokazywać liczbę. To ten sam zabieg, którym
// serwisy takie jak home.pl robią ze strony coś ludzkiego zamiast katalogu.
//
// Potok: fal.ai generuje portret na jednolitym tle → drugi model wycina tło →
// zapisujemy PNG z przezroczystością i warianty WebP/AVIF zachowujące kanał alfa.
//
// 🔴 Osobny potok od `optimize-hero.mjs`: tamten wtapia znak AI w kadr i zapisuje
// bez przezroczystości. Tutaj znak w pliku wisiałby w pustce obok postaci, więc
// oznaczenie widoczne nakłada strona (`ZnakAI`), a w pliku zostają metadane.
//
// Użycie: FAL_KEY="<klucz>" node tools/postacie.mjs [slug ...]
import { writeFile, mkdir, readFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { OPIS_AI } from "./watermark.mjs";

const MODEL_OBRAZU = "fal-ai/flux-pro/v1.1-ultra";
const MODEL_WYCINANIA = "fal-ai/birefnet";
const QUEUE = "https://queue.fal.run";
const OUT_SRC = "assets/postacie-src";
const OUT_PUB = "public/images/postacie";

/**
 * Ile ujęć zamawiamy na jedną postać.
 *
 * Powód: model myli się przy dłoniach w sposób nieprzewidywalny — ta sama poza
 * raz wychodzi poprawnie, raz z trzecią ręką. Taniej i pewniej jest zamówić
 * kilka ujęć naraz i wybrać zdrowe, niż powtarzać pojedyncze próby.
 */
const WARIANTOW = 4;

const MAX_POLL = 90;
const POLL_MS = 2500;

/** Szerokości wariantów — postacie stoją w kolumnie, więc nie potrzebują 1920. */
const SZEROKOSCI = [420, 640, 900];

/**
 * Wspólny opis wyglądu i światła. Musi zgadzać się ze stałą STYL z generatora
 * scen, inaczej postać wygląda jak wycięta z innego serwisu niż reszta zdjęć.
 * Jednolite, jasne tło jest tu wymogiem technicznym: po nim model wycinający
 * rozpoznaje krawędzie włosów i ubrania.
 */
/**
 * 🔴 KADROWANIE JEST WAŻNIEJSZE NIŻ OPIS (nauka z dwóch audytów, 2026-08-26).
 *
 * Wszystkie ciężkie wady w obu audytach siedziały w jednym miejscu: otwartych
 * dłoniach pokazanych w całości. Zdublowane paznokcie, zrośnięte palce, dłoń
 * lustrzana, brak nadgarstka — za każdym razem to samo. Żaden opis tego nie
 * naprawił, bo model psuje dłonie niezależnie od tego, co mu o nich powiemy.
 *
 * Dlatego pozy są tak dobrane, żeby dłonie albo spoczywały na czymś (blat,
 * teczka, kubek), albo wypadały poza kadr. Kierunek, w którym postać „pokazuje",
 * niesie wtedy spojrzenie i pochylenie ciała — czytelne dla człowieka tak samo
 * jak wyciągnięty palec, a niemożliwe do zepsucia.
 */
const STYL =
  "studio photograph on a plain uniform light grey background, bright even daylight, " +
  "Central European person with Polish features, fair to light complexion, natural everyday appearance, " +
  "warm genuine smile, friendly open posture, business casual clothing in navy, light blue or ivory, " +
  // 🔴 O anatomii mówimy WYŁĄCZNIE w polu `negative_prompt` (stała UNIKAJ).
  // Wzmianka o dłoniach w opisie pozytywnym działa odwrotnie do zamiaru: model
  // dyfuzyjny traktuje ją jak wskazanie, na czym się skupić, i produkuje ich
  // więcej albo dokłada artefakty. Sprawdzone 2026-08-26 — pierwsza wersja
  // opisu wprost żądała „dwóch rąk" i dała postacie z trzema.
  "sharp focus, no props other than described, photorealistic, 8k";

/** Cechy, których model ma unikać — wpisywane w osobne pole promptu. */
const UNIKAJ =
  "extra arm, extra limb, third hand, extra fingers, missing fingers, fused fingers, " +
  "deformed hands, merged hands, malformed limbs, distorted anatomy, mutated body, " +
  "crossed arms, cut off hand, blurred hands, text, watermark, logo";

const POSTACIE = {
  // Konsultantka ze słuchawkami — twarz firmy na stronie kontaktu.
  // Kadr od klatki piersiowej w górę: dłonie w ogóle nie wchodzą w ujęcie.
  "konsultantka-sluchawki":
    "a woman in her early thirties wearing a professional headset with a microphone, chest-up portrait, arms not visible in frame, head turned slightly to her left as if looking at something beside her, warm genuine smile",
  // Doradca — ręce spoczywają na zamkniętym laptopie, palce razem, bez gestu.
  "doradca-kciuk":
    "a man in his thirties standing behind a tall desk, both hands resting flat and still on a closed laptop in front of him, seen from the waist up, looking at the camera with a confident friendly smile",
  // Kobieta zwrócona i pochylona w bok — „pokazuje" postawą, nie palcem.
  "wskazuje-prawo":
    "a woman in her early thirties standing with her body turned slightly to her left and leaning that way, holding a slim closed folder against her chest with both arms, looking to her left with an interested warm expression",
  "trzyma-tablet":
    "a man in his thirties standing, holding a tablet flat against his chest with both arms wrapped around it, looking at the camera with a friendly smile",
  // Kadr do klatki piersiowej — dłonie poza ujęciem.
  "podnosi-reke":
    "a woman in her late twenties, chest-up portrait, arms not visible in frame, looking straight at the camera with a warm open smile",
  "pokazuje-gore":
    "a man in his forties standing with both hands in his trouser pockets, seen from the waist up, looking slightly upward with a confident encouraging expression",
};

const naglowki = (klucz) => ({ Authorization: `Key ${klucz}`, "Content-Type": "application/json" });

/** Zleca zadanie i czeka na wynik; adresy biorą się z odpowiedzi, nie z nazwy modelu. */
async function zadanie(klucz, model, dane) {
  const zlecenie = await fetch(`${QUEUE}/${model}`, {
    method: "POST",
    headers: naglowki(klucz),
    body: JSON.stringify(dane),
  });
  if (!zlecenie.ok) {
    throw new Error(`${model}: HTTP ${zlecenie.status} ${await zlecenie.text()}`);
  }
  const { status_url: statusUrl, response_url: wynikUrl, request_id: id } = await zlecenie.json();

  for (let próba = 0; próba < MAX_POLL; próba += 1) {
    await new Promise((dalej) => setTimeout(dalej, POLL_MS));
    const stan = await fetch(statusUrl, { headers: naglowki(klucz) });
    const { status } = await stan.json();
    if (status === "COMPLETED") {
      const odpowiedz = await fetch(wynikUrl, { headers: naglowki(klucz) });
      return odpowiedz.json();
    }
    if (status !== "IN_QUEUE" && status !== "IN_PROGRESS") {
      throw new Error(`${model}: zadanie ${id} zakończyło się stanem ${status}`);
    }
  }
  throw new Error(`${model}: zadanie ${id} nie skończyło się w ${(MAX_POLL * POLL_MS) / 1000} s`);
}

const klucz = process.env.FAL_KEY;
if (!klucz) {
  console.error("Brak klucza: ustaw zmienną środowiskową FAL_KEY.");
  process.exit(1);
}

// Drugi argument (liczba) wskazuje, które ujęcie ma trafić na stronę.
const argumenty = process.argv.slice(2);
const wybor = Number(argumenty.find((a) => /^[1-9]$/.test(a)) ?? 1);
const wybrane = argumenty.filter((a) => !/^[1-9]$/.test(a));
const lista = Object.entries(POSTACIE).filter(([slug]) => wybrane.length === 0 || wybrane.includes(slug));
if (lista.length === 0) {
  console.error(`Nieznany slug. Dostępne: ${Object.keys(POSTACIE).join(", ")}`);
  process.exit(1);
}

await mkdir(OUT_SRC, { recursive: true });
await mkdir(OUT_PUB, { recursive: true });

for (const [slug, opis] of lista) {
  console.log(`\n${slug}`);

  // Gdy ujęcia tej postaci już leżą na dysku, NIE zamawiamy nowych — bierzemy
  // wskazane. Inaczej po obejrzeniu czterech ujęć i wybraniu numeru dostawaliśmy
  // cztery zupełnie inne zdjęcia i cały wybór szedł na marne.
  const zapisany = path.join(OUT_SRC, "warianty", `${slug}-${wybor}.png`);
  const maZapisany = await access(zapisany).then(
    () => true,
    () => false,
  );

  let adresObrazu;
  if (maZapisany) {
    console.log(`  używam zapisanego ujęcia nr ${wybor}`);
    // Model wycinający przyjmuje obraz podany wprost w adresie danych.
    adresObrazu = `data:image/png;base64,${(await readFile(zapisany)).toString("base64")}`;
  } else {
    const obraz = await zadanie(klucz, MODEL_OBRAZU, {
      prompt: `${opis}. ${STYL}`,
      negative_prompt: UNIKAJ,
      aspect_ratio: "3:4",
      num_images: WARIANTOW,
      output_format: "png",
      enable_safety_checker: true,
    });

    const ujecia = obraz.images ?? [];
    if (ujecia.length === 0) {
      throw new Error(`${slug}: usługa nie zwróciła obrazu`);
    }

    await mkdir(path.join(OUT_SRC, "warianty"), { recursive: true });
    for (const [i, ujecie] of ujecia.entries()) {
      const bajty = Buffer.from(await (await fetch(ujecie.url)).arrayBuffer());
      await writeFile(path.join(OUT_SRC, "warianty", `${slug}-${i + 1}.png`), bajty);
    }
    console.log(`  ujęć do przeglądu: ${ujecia.length} (${OUT_SRC}/warianty/)`);
    adresObrazu = ujecia[wybor - 1]?.url ?? ujecia[0].url;
  }
  const wyciete = await zadanie(klucz, MODEL_WYCINANIA, { image_url: adresObrazu });
  const adresWycietego = wyciete.image?.url ?? wyciete.images?.[0]?.url;
  if (!adresWycietego) {
    throw new Error(`${slug}: model wycinający nie zwrócił obrazu`);
  }

  const plik = Buffer.from(await (await fetch(adresWycietego)).arrayBuffer());
  const zrodlo = path.join(OUT_SRC, `${slug}.png`);
  await writeFile(zrodlo, plik);

  // Przycinamy pustą przestrzeń wokół postaci: model zostawia ją tam, gdzie
  // było tło, a wtedy postać w układzie strony wisi w niewidzialnej ramce.
  const przyciete = await sharp(zrodlo).trim({ threshold: 1 }).toBuffer();
  const meta = await sharp(przyciete).metadata();
  console.log(`  wycięte: ${meta.width}×${meta.height}`);

  for (const w of SZEROKOSCI) {
    const podstawa = sharp(przyciete)
      .resize(w, null, { withoutEnlargement: true })
      .withMetadata({ exif: { IFD0: { ImageDescription: OPIS_AI, Copyright: OPIS_AI } } });

    await podstawa.clone().webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(OUT_PUB, `${slug}-${w}.webp`));
    await podstawa.clone().avif({ quality: 58 }).toFile(path.join(OUT_PUB, `${slug}-${w}.avif`));
  }
  await sharp(przyciete)
    .resize(900, null, { withoutEnlargement: true })
    .withMetadata({ exif: { IFD0: { ImageDescription: OPIS_AI, Copyright: OPIS_AI } } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT_PUB, `${slug}.png`));

  console.log(`  zapisano ${SZEROKOSCI.length * 2 + 1} plików w ${OUT_PUB}`);
}

console.log("\nGotowe.");
