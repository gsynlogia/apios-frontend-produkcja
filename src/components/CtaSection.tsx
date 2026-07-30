import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { HeroBg } from "./HeroBg";
import { ButtonLink } from "./ui/Button";
import { Section } from "./ui/Section";

export interface CtaSectionProps {
  locale: Locale;
}

const HEADING_ID = "cta-naglowek";

/**
 * Zamykające wezwanie do działania — jedyny ciemny pas na stronie.
 *
 * Ciemne tło jest tu użyte oszczędnie właśnie po to, żeby ten jeden blok
 * wybijał się z rytmu jasnych sekcji. Pod spodem leży zdjęcie szklanej
 * fasady o zmierzchu, mocno przygaszone — daje pasowi fakturę zamiast
 * płaskiej plamy koloru, nie odbierając tekstowi kontrastu.
 */
export function CtaSection({ locale }: CtaSectionProps) {
  return (
    <Section surface="deep" ariaLabelledBy={HEADING_ID} className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0">
        <HeroBg slug="cta-band" alt="" sizes="100vw" className="opacity-20" />
        <div className="absolute inset-0 bg-deep/80" />
      </div>

      <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <h2 id={HEADING_ID} className="max-w-[20ch] text-[clamp(28px,3.2vw,46px)] text-on-deep">
            {UI.ctaTitle[locale]}
          </h2>
          <p className="mt-5 max-w-[56ch] text-[15.5px] text-on-deep-2">{UI.ctaLead[locale]}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/kontakt" variant="primary">
            {UI.getQuote[locale]}
            <ArrowRight aria-hidden="true" size={15} />
          </ButtonLink>
          <ButtonLink href="/oferta" variant="onDeep">
            {UI.allServices[locale]}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
