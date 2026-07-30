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
        <div
          role="tablist"
          aria-label={label}
          className="grid grid-cols-2 gap-x-6 sm:grid-cols-4 lg:grid-cols-7"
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
                  "group cursor-pointer border-t-2 py-4 text-left transition-colors duration-200 ease-apios",
                  isActive ? "border-accent" : "border-transparent hover:border-line-2",
                )}
              >
                <span className="block font-mono text-[10.5px] tracking-[0.18em] text-ink-3">
                  {tab.number}
                </span>
                <span
                  className={cn(
                    "mt-1 block text-[13px] font-medium transition-colors duration-200 ease-apios",
                    isActive ? "text-ink" : "text-ink-3 group-hover:text-ink",
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
