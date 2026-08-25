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
        {/* Cztery liczby jako miękkie kafle. Wcześniej rozdzielały je kreski
            biegnące przez cały pas — układ czytał się jak nagłówek tabeli. */}
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.value} className="rounded-lg bg-sunken px-6 py-7">
              <dt className="sr-only">{stat.label[locale]}</dt>
              <dd>
                <span className="block font-display text-[clamp(28px,2.8vw,40px)] font-semibold tabular-nums text-ink">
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
