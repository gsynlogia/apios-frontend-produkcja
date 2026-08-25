// Narzędzie buildowe: generowanie zdjęć serwisu przez fal.ai (FLUX 1.1 Pro Ultra).
//
// Powód obecności: serwis bez fotografii czyta się jak dokumentacja techniczna —
// same ramki, kreski i tekst. Zdjęcie w sekcji nie jest ozdobą, tylko sygnałem
// „tu mieszka konkretna usługa". Zdjęć stockowych nie kupujemy, więc obrazy
// powstają na miejscu, w jednym, spójnym stylu opisanym w STYL.
//
// Klucz API pochodzi WYŁĄCZNIE ze zmiennej środowiskowej (sekcja 27.8 CLAUDE.md —
// zero sekretów w kodzie). Źródło wartości: sejf `Claude/…/Hasla/info.txt`.
//
// Użycie:
//   FAL_KEY="<klucz>" node tools/generate-images.mjs [slug ...]
//
// Wyjście: assets/hero-src/slide-<slug>.jpg (oryginały poza public/).
// Potem OBOWIĄZKOWO: node tools/optimize-hero.mjs — dopiero to tworzy warianty
// AVIF/WebP w public/images/hero/, z których korzysta komponent HeroBg.
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const MODEL = "fal-ai/flux-pro/v1.1-ultra";
const QUEUE = "https://queue.fal.run";
const OUT_DIR = "assets/hero-src";

// Anti-loop (sekcja 9.1/9.4): twardy limit odpytywania i wykładnicze wycofanie.
const MAX_POLL = 60;
const POLL_MS = 2500;
const MAX_RETRY = 3;

/**
 * Wspólny opis stylu doklejany do każdego promptu.
 *
 * Powód obecności: bez niego każde zdjęcie ma inną temperaturę barw i inne
 * światło, a strona zaczyna wyglądać jak kolaż z kilku źródeł. Wartości
 * odpowiadają palecie serwisu: ciepła kość słoniowa w tle, granat i błękit
 * jako jedyne mocne barwy.
 */
const STYL = [
  "editorial photograph, bright airy natural daylight, soft diffused shadows",
  "warm ivory and off-white environment, deep navy blue and cobalt blue accents only",
  "clean minimal composition with generous negative space, shallow depth of field",
  "modern Scandinavian workspace aesthetic, premium corporate photography",
  "no text, no logos, no watermarks, no charts, photorealistic, 8k",
].join(", ");

/**
 * Zdjęcia serwisu. Klucz = slug pliku, wartość = treść zdjęcia.
 *
 * Kadry są celowo poziome i „oddychające" — każde zdjęcie trafia albo w tło
 * sekcji, albo w połowę karty, więc środek kadru musi znieść nałożenie tekstu.
 */
const ZDJECIA = {
  "home-hero":
    "over-the-shoulder view of a designer at a large desk reviewing an analytics dashboard on a slim monitor, warm morning light through tall windows, indoor plants blurred in the background",
  "why-us":
    "two colleagues in smart-casual clothing discussing over a laptop in a bright meeting room with a light oak table, glass wall behind them, relaxed professional atmosphere",
  process:
    "close-up of hands arranging paper cards and sticky notes into a sequence on a light oak table next to a laptop and a cup of coffee, planning session, top-down three-quarter angle",
  "cta-band":
    "abstract architectural detail of a modern glass facade at blue hour, deep navy sky, clean geometric repetition, cobalt reflections",
  about:
    "wide shot of a small creative studio interior, empty light oak desks with monitors, plants and warm lamps, calm early morning atmosphere",
  results:
    "close-up of a tablet on a light desk showing a simple upward performance curve, notebook and pen beside it, soft daylight from the left",

  // Siedem obszarów oferty. Kadry celowo JASNE i przedmiotowe.
  // Pierwsza wersja tych zdjęć była utrzymana w ciemnej, „cybernetycznej"
  // stylistyce (granatowe serwerownie, świecące siatki). Na jasnych kartach
  // strony głównej wyglądały jak wklejone z innego serwisu, a na podstronach
  // ciemne zdjęcie pod ciemną powłoką zamieniało się w czarną plamę.
  seo: "close-up of a laptop screen with a clean search results page and a rising line chart, on a light oak desk, coffee cup and small plant beside it, bright daylight",
  "strony-internetowe":
    "designer's desk with paper wireframe sketches, a colour swatch fan and a laptop showing a simple website layout, light oak surface, bright daylight",
  "katalogi-firm":
    "smartphone on a light desk showing a clean map with location pins, small potted plant and notebook beside it, bright daylight from the window",
  "automatyzacje-ai":
    "laptop on a light desk displaying a simple flow diagram of connected boxes, minimal desk accessories, bright airy office, shallow depth of field",
  "agenci-ai-n8n":
    "two monitors on a light desk showing a node based workflow editor with connected nodes, plant and notebook beside them, bright morning light",
  cyberbezpieczenstwo:
    "close-up of a laptop on a light desk showing a padlock security shield icon on screen, keys and notebook beside it, clean bright office, soft daylight",
  "narzedzia-marketingowe":
    "smartphone and tablet on a light desk showing simple social media analytics tiles, notebook and pen beside them, bright natural daylight",
  "e-konsultacja":
    "laptop on a light oak desk showing a video call window with a calendar beside it, notebook, pen and a cup of coffee, bright daylight from a tall window, empty chair",
};

class FalClient {
  #key;

  constructor(key) {
    if (!key) {
      throw new Error("Brak klucza: ustaw zmienną środowiskową FAL_KEY.");
    }
    this.#key = key;
  }

  get #headers() {
    return { Authorization: `Key ${this.#key}`, "Content-Type": "application/json" };
  }

  /**
   * Zleca zadanie i zwraca adresy zwrócone przez usługę.
   *
   * Adresy MUSZĄ pochodzić z odpowiedzi, a nie być składane z identyfikatora
   * modelu: kolejka odpowiada pod ścieżką rodziny (`fal-ai/flux-pro`), nie
   * pod pełnym identyfikatorem wariantu (`fal-ai/flux-pro/v1.1-ultra`).
   * Ręcznie złożony adres zwraca pustą odpowiedź i wygląda jak błąd parsera.
   */
  async #submit(prompt) {
    const response = await fetch(`${QUEUE}/${MODEL}`, {
      method: "POST",
      headers: this.#headers,
      body: JSON.stringify({
        prompt: `${prompt}. ${STYL}`,
        aspect_ratio: "16:9",
        num_images: 1,
        output_format: "jpeg",
        enable_safety_checker: true,
      }),
    });
    if (!response.ok) {
      throw new Error(`Zlecenie odrzucone (HTTP ${response.status}): ${await response.text()}`);
    }
    const dane = await response.json();
    return { status: dane.status_url, wynik: dane.response_url, id: dane.request_id };
  }

  /** Odpytuje o stan zadania aż do zakończenia albo do wyczerpania limitu prób. */
  async #await({ status: statusUrl, id }) {
    for (let próba = 0; próba < MAX_POLL; próba += 1) {
      await new Promise((resolve) => setTimeout(resolve, POLL_MS));
      const response = await fetch(statusUrl, { headers: this.#headers });
      const { status } = await response.json();
      if (status === "COMPLETED") {
        return;
      }
      if (status !== "IN_QUEUE" && status !== "IN_PROGRESS") {
        throw new Error(`Zadanie ${id} zakończyło się stanem ${status}.`);
      }
    }
    throw new Error(`Zadanie ${id} nie skończyło się w ${(MAX_POLL * POLL_MS) / 1000} s.`);
  }

  async #result({ wynik, id }) {
    const response = await fetch(wynik, { headers: this.#headers });
    const { images } = await response.json();
    const url = images?.[0]?.url;
    if (!url) {
      throw new Error(`Zadanie ${id} nie zwróciło obrazu.`);
    }
    const file = await fetch(url);
    return Buffer.from(await file.arrayBuffer());
  }

  /** Pełny cykl: zlecenie → oczekiwanie → pobranie, z wykładniczym wycofaniem. */
  async generate(prompt) {
    let ostatni;
    for (let próba = 1; próba <= MAX_RETRY; próba += 1) {
      try {
        const zadanie = await this.#submit(prompt);
        await this.#await(zadanie);
        return await this.#result(zadanie);
      } catch (błąd) {
        ostatni = błąd;
        if (próba < MAX_RETRY) {
          const zwłoka = 2 ** (próba - 1) * 1000;
          console.warn(`  próba ${próba} nieudana (${błąd.message}) — ponawiam za ${zwłoka} ms`);
          await new Promise((resolve) => setTimeout(resolve, zwłoka));
        }
      }
    }
    throw ostatni;
  }
}

const wybrane = process.argv.slice(2);
const zadania = Object.entries(ZDJECIA).filter(
  ([slug]) => wybrane.length === 0 || wybrane.includes(slug),
);

if (zadania.length === 0) {
  console.error(`Nieznany slug. Dostępne: ${Object.keys(ZDJECIA).join(", ")}`);
  process.exit(1);
}

const client = new FalClient(process.env.FAL_KEY);
await mkdir(OUT_DIR, { recursive: true });

for (const [slug, prompt] of zadania) {
  console.log(`\n${slug}`);
  const bufor = await client.generate(prompt);
  const cel = path.join(OUT_DIR, `slide-${slug}.jpg`);
  await writeFile(cel, bufor);
  console.log(`  zapisano ${cel} (${(bufor.length / 1024).toFixed(0)} kB)`);
}

console.log("\nGotowe. Teraz uruchom: node tools/optimize-hero.mjs");
