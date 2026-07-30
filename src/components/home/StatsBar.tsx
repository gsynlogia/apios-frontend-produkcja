import type { Stat } from "@/content/home";
import type { Locale } from "@/content/types";
import { Container } from "../ui/Container";

export interface StatsBarProps {
  stats: readonly Stat[];
  locale: Locale;
}

/**
 * Pas czterech liczb pod sekcją otwierającą.
 *
 * Liczby pisane są czcionką o stałej szerokości znaku i z `tabular-nums`,
 * żeby kolumny nie drgały przy zmianie treści w drugim języku.
 */
export function StatsBar({ stats, locale }: StatsBarProps) {
  return (
    <section className="border-b border-line bg-card">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.value}
              className={[
                "px-2 py-9 first:pl-0",
                index % 2 === 1 ? "border-l border-line pl-6" : "",
                index >= 2 ? "border-t border-line lg:border-t-0" : "",
                "lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0",
              ].join(" ")}
            >
              <dt className="sr-only">{stat.label[locale]}</dt>
              <dd>
                <span className="block font-display text-[clamp(30px,3vw,44px)] font-semibold tabular-nums text-ink">
                  {stat.value}
                </span>
                <span className="mt-2 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-3">
                  {stat.label[locale]}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
