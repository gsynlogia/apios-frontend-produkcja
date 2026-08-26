/**
 * Znak informujący, że zdjęcie powstało z użyciem sztucznej inteligencji.
 *
 * PODSTAWA PRAWNA — sprawdzona w trzech niezależnych analizach (2026-08-26),
 * ostatecznie na źródłach urzędowych, nie na omówieniach:
 *
 * • Art. 50 ust. 2 rozporządzenia (UE) 2024/1689 nakłada obowiązek oznaczenia
 *   czytelnego maszynowo na DOSTAWCĘ systemu (u nas: twórcę modelu FLUX),
 *   nie na nas. Art. 50 ust. 4 nakłada na publikującego obowiązek UJAWNIENIA,
 *   ale tylko dla treści będących deepfake'iem. Widoczny znak wodny nie pada
 *   w art. 50 ani razu.
 * • Wytyczne Komisji Europejskiej z 20.07.2026 (C(2026) 5054 final) czytają
 *   definicję deepfake'a szeroko: wystarczy, że scena przypomina coś, co
 *   „istnieje, mogłoby wiarygodnie istnieć albo mogło istnieć". Fotorealistyczne
 *   ujęcie zespołu przy pracy na stronie firmy mieści się w tym opisie.
 * • Kodeks Praktyk KE „on Transparency of AI-Generated Content" (10.06.2026),
 *   Środek 1.1 lit. a, s. 29: znak ma nieść jako główny element wizualny skrót
 *   „AI" WIELKIMI literami. Sam symbol bez liter nie spełnia specyfikacji —
 *   dlatego iskra stoi tu obok napisu, a nie zamiast niego.
 * • Oficjalne ikony UE wydano w czterech wariantach, w tym „white with 50%
 *   transparency" — półprzezroczysty znak bez własnego tła jest więc wzorcem
 *   Komisji, a nie odstępstwem.
 * • Polska ustawa o systemach sztucznej inteligencji (Dz.U. 2026 poz. 1003,
 *   w mocy od 11.08.2026) nie dodaje własnych wymogów oznaczania treści —
 *   odsyła wprost do rozporządzenia.
 *
 * DLACZEGO W PRZEGLĄDARCE, A NIE WTOPIONY W PLIK:
 *   1. zdjęcia są przycinane do kadru kontenera (`object-cover`), więc znak
 *      wtopiony w róg pliku wypadał poza widoczny obszar,
 *   2. wtopiony znak skalował się razem z wariantem obrazu — na kaflu wychodził
 *      inny niż na zdjęciu przez całą szerokość ekranu,
 *   3. tutaj jest jeden, zawsze tej samej wielkości i zawsze widoczny.
 * Opis pochodzenia zostaje dodatkowo w metadanych pliku (tools/watermark.mjs).
 *
 * WYGLĄD: bez własnego tła — tłem jest samo zdjęcie. Czytelność na jasnym
 * i ciemnym kadrze daje cień (`.apios-znak-ai`), nie prostokąt pod spodem.
 * Prostokątna plakietka wyglądała jak naklejka doklejona do fotografii.
 */
export interface ZnakAIProps {
  /**
   * Wariant ciemny — do postaci i zdjęć stojących na jasnym tle.
   *
   * Biały znak z cieniem jest czytelny na fotografii, ale na jasnym tle sekcji
   * zostaje z niego szara plama. Tam potrzebny jest znak ciemny.
   */
  ciemny?: boolean;
  /**
   * Strona kadru, przy której stoi znak.
   *
   * Domyślnie lewa — Google znakuje prawy dolny róg, więc nasz znak stoi
   * naprzeciw i nie da się go pomylić z cudzym. Prawa jest dla fotografii
   * w sekcji otwierającej: tam lewa krawędź zdjęcia jest wygaszona maską
   * w stronę tekstu i znak po prostu w niej ginie.
   */
  strona?: "lewa" | "prawa";
}

export function ZnakAI({ strona = "lewa", ciemny = false }: ZnakAIProps) {
  return (
    <span
      aria-hidden="true"
      title="Zdjęcie wygenerowane przez sztuczną inteligencję"
      className={`pointer-events-none absolute bottom-2.5 z-10 inline-flex select-none items-center gap-1 ${
        ciemny
          ? "apios-znak-ai apios-znak-ai--ciemny rounded-full bg-page/85 px-2 py-0.5 text-ink"
          : "apios-znak-ai text-white/85"
      } ${strona === "prawa" ? "right-4" : "left-3"}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
        <path d="M12 2 Q13.6 10.4 22 12 Q13.6 13.6 12 22 Q10.4 13.6 2 12 Q10.4 10.4 12 2 Z" />
      </svg>
      <span className="font-mono text-[10px] font-medium tracking-[0.14em]">AI</span>
    </span>
  );
}
