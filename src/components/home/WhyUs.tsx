import type { WhyItem } from "@/content/home";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { HeroBg } from "../HeroBg";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

export interface WhyUsProps {
  items: readonly WhyItem[];
  locale: Locale;
}

const HEADING_ID = "dlaczego-naglowek";

/**
 * „Konkrety zamiast obietnic" — powody współpracy w formie numerowanej listy.
 *
 * Układ dwukolumnowy: nagłówek stoi po lewej i nie przewija się razem
 * z listą, przez co czytelnik nie gubi kontekstu przy dłuższej liście.
 */
export function WhyUs({ items, locale }: WhyUsProps) {
  return (
    <Section surface="card" rounded ariaLabelledBy={HEADING_ID}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        {/* Zdjęcie stoi pod nagłówkiem, a nie obok listy: lewa kolumna była
            pusta na całą wysokość sekcji, przez co strona wyglądała jak
            niedokończony dokument. */}
        <div className="lg:sticky lg:top-[104px] lg:self-start">
          <SectionHeading id={HEADING_ID} eyebrow={UI.whyKicker[locale]} title={UI.whyTitle[locale]} />

          <div className="apios-rise relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-lg border border-line shadow-card sm:block">
            <HeroBg
              slug="why-us"
              alt={UI.whyAlt[locale]}
              sizes="(min-width: 1024px) 460px, 100vw"
            />
          </div>
        </div>

        {/* Punkty jako miękkie kafle z numerem w kółku. Wcześniej stały tu
            wiersze rozdzielone kreskami — czytało się to jak wyciąg z tabeli,
            a mają być cztery powody, dla których warto z nami pracować. */}
        <ol className="space-y-4">
          {items.map((item, index) => (
            <li
              key={item.title.pl}
              className="apios-rise grid gap-4 rounded-lg bg-sunken p-6 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-7"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-tint font-mono text-[12px] font-medium text-accent-2">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[19px]">{item.title[locale]}</h3>
                <p className="mt-2 max-w-[58ch] text-[14.5px] text-ink-2">{item.desc[locale]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
