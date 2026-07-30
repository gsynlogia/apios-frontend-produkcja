import { TESTIMONIALS } from "@/content/sections";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Section } from "./ui/Section";
import { SectionHeading } from "./ui/SectionHeading";

export interface TestimonialsProps {
  locale: Locale;
}

const HEADING_ID = "opinie-naglowek";

/** Opinie klientów — trzy wypowiedzi z podpisem autora. */
export function Testimonials({ locale }: TestimonialsProps) {
  return (
    <Section ariaLabelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow={UI.testimonialsKicker[locale]}
        title={UI.testimonialsTitle[locale]}
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <figure
            key={item.author}
            className="apios-rise flex flex-col rounded-lg border border-line bg-card p-7 shadow-card"
          >
            <blockquote className="grow text-[15px] text-ink-2">
              <p>{`„${item.quote[locale]}"`}</p>
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-tint font-mono text-[12px] font-medium text-accent-2"
              >
                {item.initials}
              </span>
              <span>
                <span className="block text-[14px] font-medium text-ink">{item.author}</span>
                <span className="block text-[12.5px] text-ink-3">{item.role[locale]}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
