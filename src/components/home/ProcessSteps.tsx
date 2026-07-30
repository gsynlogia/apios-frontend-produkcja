import type { ProcessStep } from "@/content/home";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Card } from "../ui/Card";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

export interface ProcessStepsProps {
  steps: readonly ProcessStep[];
  locale: Locale;
}

const HEADING_ID = "proces-naglowek";

/**
 * „Przejrzysty proces" — cztery etapy współpracy.
 *
 * Kolejność jest tu treścią, dlatego lista jest uporządkowana (`<ol>`),
 * a nie zbiorem kart. Czytnik ekranu zapowie ją jako sekwencję.
 */
export function ProcessSteps({ steps, locale }: ProcessStepsProps) {
  return (
    <Section surface="tint" bordered ariaLabelledBy={HEADING_ID}>
      <SectionHeading
        id={HEADING_ID}
        eyebrow={UI.processKicker[locale]}
        title={UI.processTitle[locale]}
      />

      {/* Etapy stoją na białych kartach, nie na samych kreskach. Na chłodnym
          tle sekcji karta wydziela etap wyraźniej niż linia nad tekstem. */}
      <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.number}>
            <Card className="apios-rise h-full p-7">
              <span className="font-mono text-[11px] tracking-[0.18em] text-accent">
                {step.number}
              </span>
              <h3 className="mt-3 text-[18px]">{step.title[locale]}</h3>
              <p className="mt-3 text-[14px] text-ink-2">{step.desc[locale]}</p>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
