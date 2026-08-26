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
 * Ile ujęć zamawiamy na jedno zdjęcie.
 *
 * Powód: model psuje dłonie nieprzewidywalnie — ta sama scena raz wychodzi
 * czysto, raz z ręką sięgającą przez cały pokój. Taniej zamówić kilka ujęć
 * naraz i wybrać zdrowe niż powtarzać pojedyncze próby.
 */
const UJEC = 4;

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
 * Część kadrów pokazuje ludzi przy pracy — konsultanta prezentującego wynik
 * i zespoły przy zadaniach. Powód: sam sprzęt na biurku nie mówi, że po drugiej
 * stronie stoi ktoś, kto tę usługę wykona. Twarze są dopuszczalne w kadrach
 * ilustracyjnych, ale NIE przy opiniach klientów — tam zrobiłyby z wymyślonych
 * cytatów fałszywe referencje.
 *
 * Kadry są celowo poziome i „oddychające" — każde zdjęcie trafia albo w tło
 * sekcji, albo w połowę karty, więc środek kadru musi znieść nałożenie tekstu.
 */
/**
 * Dopisek dla kadrów, w których widać ludzi.
 *
 * Powód obecności: model domyślnie dobiera wygląd postaci z całego świata,
 * a serwis jest polski i mówi do polskich firm. Zdjęcia mają wyglądać jak
 * z biura w Gdańsku, nie jak stock z innego kontynentu (decyzja Szymona,
 * 2026-08-26). Dopisek dotyczy wyłącznie wyglądu osób — światło, barwy
 * i kompozycję nadal ustala stała STYL.
 */
const LUDZIE =
  "Central European people with Polish features, fair to light complexion, natural everyday appearance, no exaggerated styling";

const ZDJECIA = {
  "why-us":
    `two specialists working side by side at a light oak desk, one pointing at a website analytics dashboard on a monitor while the other writes in a notebook, bright open office, glass wall behind, ${LUDZIE}`,
  "cta-band":
    "abstract architectural detail of a modern glass facade at blue hour, deep navy sky, clean geometric repetition, cobalt reflections",
  about:
    `small team of four at work in a bright studio, one person sketching a site structure on a glass board while the others work at light oak desks with monitors, plants, calm morning light, ${LUDZIE}`,
  results:
    `a consultant standing beside a large wall screen presenting a rising traffic chart drawn in deep navy blue, gesturing toward the screen for two seated colleagues, bright meeting room with a light oak table, strictly no orange or warm accent colours, ${LUDZIE}`,

  // Siedem obszarów oferty. Kadry celowo JASNE i przedmiotowe.
  // Pierwsza wersja tych zdjęć była utrzymana w ciemnej, „cybernetycznej"
  // stylistyce (granatowe serwerownie, świecące siatki). Na jasnych kartach
  // strony głównej wyglądały jak wklejone z innego serwisu, a na podstronach
  // ciemne zdjęcie pod ciemną powłoką zamieniało się w czarną plamę.
  seo:
    "close-up of a laptop screen showing a search engine results page with a rising ranking chart overlay, hand on trackpad, light oak desk, small plant, bright daylight",
  "strony-internetowe":
    `web designer seated at a large monitor showing a page layout, hands resting on the keyboard, a colleague standing beside the desk with arms at their sides looking at the screen, paper wireframes on the light desk, bright studio, ${LUDZIE}`,
  "katalogi-firm":
    "smartphone showing a business profile card with star ratings and opening hours next to a printed map with location pins on a light desk, bright daylight",
  "automatyzacje-ai":
    "wide monitor showing a branching automation flow with connected nodes and small status badges, second screen with a document queue, light desk, plant, bright office",
  "agenci-ai-n8n":
    `two engineers seated at a light oak desk, both with hands resting on the desk, looking at a wide monitor showing a node based workflow, second screen with a chat panel, bright office, screens without text labels, ${LUDZIE}`,
  cyberbezpieczenstwo:
    "laptop showing a security dashboard with a shield badge and a list of resolved findings, a hardware security key and notebook on a light desk, bright office",
  "narzedzia-marketingowe":
    "tablet and phone showing a social media content calendar and a simple reach chart, sticky notes and pen on a light desk, bright daylight",
  "e-konsultacja":
    `consultant seated in a bright room during an online consultation, hands resting on the light oak desk beside a laptop showing a video call, notebook and coffee cup on the desk, tall window, ${LUDZIE}`,
};

/**
 * Portrety pojedynczych osób — kadr pionowy.
 *
 * Powód osobnej listy: te zdjęcia nie idą w tło sekcji, tylko w kadr o kształcie
 * łuku albo koła, obok tekstu. Kadr poziomy trzeba by wtedy przyciąć tak mocno,
 * że z człowieka zostawałby pas oczu. Wzorzec (home.pl) trzyma je dokładnie tak:
 * jedna osoba, blisko, w kształcie innym niż prostokąt.
 *
 * Ta sama stała STYL co wyżej — inaczej portret wyglądałby jak wklejony
 * z innego serwisu.
 */
const POSTACIE = {
  "osoba-kontakt":
    `friendly woman wearing a headset, chest-up portrait at a bright desk, arms not visible in frame, looking at the camera with a warm natural smile, soft daylight, plain warm ivory wall behind her, ${LUDZIE}`,
  "osoba-doradca":
    `confident man in a light blue shirt, chest-up portrait in a bright office, arms not visible in frame, looking at the camera with a calm friendly expression, plain warm ivory wall behind him, ${LUDZIE}`,
  "osoba-wsparcie":
    `woman in her thirties seated at a light oak desk, forearms resting on the desk beside a laptop, turned toward the camera with a relaxed smile, notebook and coffee cup, bright room, plain warm ivory wall behind her, ${LUDZIE}`,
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
  async #submit(prompt, proporcje) {
    const response = await fetch(`${QUEUE}/${MODEL}`, {
      method: "POST",
      headers: this.#headers,
      body: JSON.stringify({
        prompt: `${prompt}. ${STYL}`,
        aspect_ratio: proporcje,
        num_images: UJEC,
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
    if (!images?.length) {
      throw new Error(`Zadanie ${id} nie zwróciło obrazu.`);
    }
    return Promise.all(
      images.map(async (obraz) => Buffer.from(await (await fetch(obraz.url)).arrayBuffer())),
    );
  }

  /** Pełny cykl: zlecenie → oczekiwanie → pobranie, z wykładniczym wycofaniem. */
  async generate(prompt, proporcje = "16:9") {
    let ostatni;
    for (let próba = 1; próba <= MAX_RETRY; próba += 1) {
      try {
        const zadanie = await this.#submit(prompt, proporcje);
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

const argumenty = process.argv.slice(2);
const wybor = Number(argumenty.find((a) => /^[1-9]$/.test(a)) ?? 1);
const wybrane = argumenty.filter((a) => !/^[1-9]$/.test(a));
const wszystkie = [
  ...Object.entries(ZDJECIA).map(([slug, prompt]) => ({ slug, prompt, proporcje: "16:9" })),
  ...Object.entries(POSTACIE).map(([slug, prompt]) => ({ slug, prompt, proporcje: "3:4" })),
];
const zadania = wszystkie.filter(({ slug }) => wybrane.length === 0 || wybrane.includes(slug));

if (zadania.length === 0) {
  console.error(`Nieznany slug. Dostępne: ${wszystkie.map((z) => z.slug).join(", ")}`);
  process.exit(1);
}

const client = new FalClient(process.env.FAL_KEY);
await mkdir(OUT_DIR, { recursive: true });

// Numer ujęcia podany w wywołaniu wskazuje, które ma trafić na stronę.
await mkdir(path.join(OUT_DIR, "warianty"), { recursive: true });

for (const { slug, prompt, proporcje } of zadania) {
  console.log(`\n${slug} (${proporcje})`);
  const ujecia = await client.generate(prompt, proporcje);

  for (const [i, bufor] of ujecia.entries()) {
    await writeFile(path.join(OUT_DIR, "warianty", `${slug}-${i + 1}.jpg`), bufor);
  }
  console.log(`  ujęć do przeglądu: ${ujecia.length} (${OUT_DIR}/warianty/)`);

  const wybrane = ujecia[wybor - 1] ?? ujecia[0];
  const cel = path.join(OUT_DIR, `slide-${slug}.jpg`);
  await writeFile(cel, wybrane);
  console.log(`  na stronę idzie ujęcie nr ${ujecia[wybor - 1] ? wybor : 1}`);
}

console.log("\nGotowe. Teraz uruchom: node tools/optimize-hero.mjs");
