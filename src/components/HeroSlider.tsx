"use client";

import { Children, useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HeroBg } from "./HeroBg";
import { HeroTabs } from "./HeroTabs";
import { Container } from "./ui/Container";

/** Opis zakładki — jedyne dane slajdu, jakich potrzebuje kod w przeglądarce. */
export interface HeroTab {
  id: string;
  label: string;
}

export interface HeroSliderProps {
  tabs: readonly HeroTab[];
  /** Etykieta zestawu zakładek dla czytników ekranu. */
  label: string;
  /**
   * Zakładka otwarta przy wejściu na stronę.
   *
   * Kolejność zakładek zostaje bez zmian — to tylko wskazanie, od której
   * zaczynamy. Zdjęcie tej zakładki dostaje wtedy priorytet pobierania,
   * więc wskaźnik czasu wyświetlenia liczy się dla niej, a nie dla pierwszej.
   */
  poczatkowy?: number;
  /** Treści slajdów wyrenderowane na serwerze — po jednym dziecku na zakładkę. */
  children: React.ReactNode;
}

/**
 * Sekcja otwierająca — siedem obszarów oferty, przełączanych nawigatorem
 * numerycznym pod spodem.
 *
 * Komponent jest wyłącznie POWŁOKĄ: dostaje gotowe treści slajdów jako dzieci
 * i zajmuje się tylko tym, który z nich jest widoczny. Dzięki temu do przeglądarki
 * jedzie logika przełączania, a nie treść strony.
 *
 * Wszystkie slajdy leżą w jednej komórce siatki i przenikają przezroczystością —
 * wysokość sekcji wyznacza najwyższy z nich i nie zmienia się przy przełączeniu,
 * więc strona nie podskakuje.
 *
 * 🔴 ŚWIADOMIE BEZ automatycznej rotacji — odstępstwo od makiety, zmierzone.
 * Rotacja co 7 s sprawiała, że każdy nowy nagłówek zgłaszał się przeglądarce jako
 * kolejny „największy element treści". Wskaźnik LCP nigdy się nie ustalał i rósł
 * do 11 sekund (pomiar na produkcji przy rzeczywistym dławieniu łącza). Dotyczy to
 * także zwykłych użytkowników: wskaźnik zamyka się dopiero przy pierwszym kliknięciu,
 * więc każdy, kto najpierw czyta, zaliczał ten sam wynik. Przy okazji: podmiana
 * treści pod ręką czytającego i tak jest wrogim zachowaniem.
 */
export function HeroSlider({ tabs, label, poczatkowy = 0, children }: HeroSliderProps) {
  const [active, setActive] = useState(poczatkowy);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const slides = Children.toArray(children);

  const select = useCallback((index: number) => {
    setActive(index);
  }, []);

  const registerTab = useCallback((index: number, node: HTMLButtonElement | null) => {
    tabRefs.current[index] = node;
  }, []);

  /** Przelicza klawisz na numer zakładki; null = klawisz nas nie dotyczy. */
  const nextIndexFor = useCallback(
    (key: string, index: number): number | null => {
      const last = tabs.length - 1;
      switch (key) {
        case "ArrowRight":
          return index === last ? 0 : index + 1;
        case "ArrowLeft":
          return index === 0 ? last : index - 1;
        case "Home":
          return 0;
        case "End":
          return last;
        default:
          return null;
      }
    },
    [tabs.length],
  );

  // Obsługa strzałkami — wymóg wzorca zakładek (WAI-ARIA).
  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      const target = nextIndexFor(event.key, index);
      if (target === null) {
        return;
      }
      event.preventDefault();
      select(target);
      tabRefs.current[target]?.focus();
    },
    [nextIndexFor, select],
  );

  return (
    <>
      <section className="apios-hero-surface relative border-b border-line" aria-label={label}>
        {/* Fotografia zmienia się razem ze slajdem — każdy obszar oferty ma
            własne zdjęcie. Wypełnia prawą część sekcji i chowa się pod maską,
            która wygasza ją do tła strony, żeby tekst po lewej miał czyste tło.

            🔴 Renderowane jest WYŁĄCZNIE zdjęcie slajdu aktywnego, a nie
            wszystkie siedem naraz. Ukryty slajd wciąż zajmuje miejsce
            w układzie, więc siedem obrazów w jednej komórce siatki pobierałoby
            się jednocześnie i dławiło pierwsze wyświetlenie strony. Tutaj przy
            starcie idzie jeden obraz, kolejny dopiero po kliknięciu zakładki. */}
        <div aria-hidden="true" className="apios-hero-photo">
          <HeroBg
            key={tabs[active].id}
            slug={tabs[active].id}
            alt=""
            priority
            znakStrona="prawa"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-left"
          />
        </div>

        <Container className="relative pb-[clamp(32px,4vw,56px)] pt-[clamp(48px,6vw,86px)]">
          <div className="grid min-h-[clamp(440px,40vw,452px)]">
            {tabs.map((tab, index) => (
              <article
                key={tab.id}
                id={`hero-panel-${tab.id}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${tab.id}`}
                aria-hidden={index !== active}
                // `inert` wyłącza slajd z obsługi klawiaturą i z drzewa dostępności.
                // Samo `aria-hidden` nie wystarcza: przyciski w ukrytym slajdzie
                // dalej łapałyby kursor klawiatury.
                inert={index !== active}
                className={cn(
                  "col-start-1 row-start-1 flex items-center transition-opacity duration-500 ease-apios",
                  index === active ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                {slides[index]}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <HeroTabs
        tabs={tabs}
        activeIndex={active}
        label={label}
        onSelect={select}
        onKeyDown={onKeyDown}
        registerTab={registerTab}
      />
    </>
  );
}
