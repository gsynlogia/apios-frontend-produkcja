"use client";

import { cn } from "@/lib/utils";
import type { HeroTab } from "./HeroSlider";
import { Container } from "./ui/Container";

export interface HeroTabsProps {
  tabs: readonly HeroTab[];
  activeIndex: number;
  label: string;
  onSelect: (index: number) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => void;
  /** Rejestruje przycisk, żeby rodzic mógł przenieść na niego kursor klawiatury. */
  registerTab: (index: number, node: HTMLButtonElement | null) => void;
}

/**
 * Nawigator obszarów pod sekcją otwierającą — numerowane zakładki.
 *
 * Zbudowany wg wzorca zakładek WAI-ARIA: w kolejności Tab stoi tylko zakładka
 * aktywna, a między zakładkami przechodzi się strzałkami. Dzięki temu klawisz
 * Tab przeskakuje cały zestaw jednym ruchem, zamiast zmuszać do siedmiu.
 */
export function HeroTabs({
  tabs,
  activeIndex,
  label,
  onSelect,
  onKeyDown,
  registerTab,
}: HeroTabsProps) {
  return (
    <section className="border-b border-line bg-card">
      <Container>
        {/* Pigułki zamiast siatki siedmiu kolumn odkreślonych u góry. Tamten
            układ był tabelą nagłówków: równe kolumny, cienkie kreski, numery
            czcionką maszynową. Pigułki mówią „to jest do klikania", mieszczą
            się w jednym rzędzie na monitorze i przewijają na telefonie. */}
        <div
          role="tablist"
          aria-label={label}
          className="apios-scroll-x flex gap-2 overflow-x-auto py-4"
        >
          {tabs.map((tab, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(node) => registerTab(index, node)}
                id={`hero-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`hero-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelect(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-[13.5px] transition-colors duration-200 ease-apios",
                  isActive
                    ? "bg-accent font-medium text-white"
                    : "bg-sunken text-ink-2 hover:bg-tint hover:text-accent-2",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
