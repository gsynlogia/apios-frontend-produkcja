import { TECHNOLOGIES } from "@/content/sections";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export interface TechnologiesProps {
  locale: Locale;
}

const HEADING_ID = "technologie-naglowek";

/** „Stack, na którym budujemy" — narzędzia pogrupowane wg obszaru zastosowania. */
export function Technologies({ locale }: TechnologiesProps) {
  return (
    <Section surface="card" rounded ariaLabelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow={UI.techKicker[locale]}
        title={UI.techTitle[locale]}
        lead={UI.techLead[locale]}
        split
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TECHNOLOGIES.map((group) => (
          <section
            key={group.title.pl}
            className="apios-rise rounded-lg border border-line bg-sunken p-6 shadow-card"
          >
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3">
              {group.title[locale]}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line-2 bg-card px-3.5 py-1.5 text-[13px] text-ink-2 shadow-card"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
