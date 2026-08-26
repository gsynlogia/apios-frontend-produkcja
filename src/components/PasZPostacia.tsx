import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Postac } from "./Postac";
import { Container } from "./ui/Container";

/**
 * Pas z dużą postacią, która pokazuje, co zrobić dalej.
 *
 * Powód obecności: strona zbudowana z kafli i nagłówków jest poprawna, ale nikt
 * z niej nie mówi. Postać bez tła, oparta o dolną krawędź pasa i wskazująca
 * ręką treść obok, zamienia blok informacji w rozmowę. To ten sam zabieg,
 * którym posługują się serwisy, na które patrzymy jak na przyjazne
 * (system-app.pl, home.pl) — i to on odpowiada za różnicę w odbiorze.
 *
 * Postać jest OZDOBĄ: nie ma opisu dla czytnika ekranu i nie niesie treści,
 * której nie ma w tekście obok. Na wąskim ekranie znika i nie jest wtedy
 * w ogóle pobierana — tam liczy się treść, nie gest.
 */

export interface PasZPostaciaProps {
  locale: Locale;
  kicker: string;
  title: string;
  lead: string;
  /** Nazwa pliku postaci bez rozszerzenia. */
  postac: string;
  /** Odbicie lustrzane — gdy gest ma iść w stronę tekstu. */
  odbij?: boolean;
  akcja?: { href: string; label: string };
  /** Powierzchnia pasa — dobierana tak, by odcinał się od sąsiadów. */
  tlo?: "tint" | "sunken";
  className?: string;
}

export function PasZPostacia({
  kicker,
  title,
  lead,
  postac,
  odbij = false,
  akcja,
  tlo = "tint",
  className,
}: PasZPostaciaProps) {
  return (
    <section className={cn(tlo === "tint" ? "bg-tint" : "bg-sunken", className)}>
      <Container>
        {/* Postać opiera się o dolną krawędź pasa, więc kolumna z tekstem ma
            własny odstęp od dołu, a kolumna z postacią nie ma go wcale. */}
        <div className="grid items-end gap-8 lg:min-h-[480px] lg:grid-cols-[minmax(0,1fr)_auto] xl:min-h-[560px]">
          <div className="py-12 lg:py-20">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
              {kicker}
            </p>
            <h2 className="mt-3 text-[clamp(24px,2.6vw,36px)]">{title}</h2>
            <p className="mt-4 max-w-[54ch] text-[clamp(15px,1.15vw,17px)] text-ink-2">{lead}</p>

            {akcja === undefined ? null : (
              <Link
                href={akcja.href}
                prefetch={false}
                className="group mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-[15px] font-medium text-white shadow-card transition-colors duration-200 ease-apios hover:bg-accent-2"
              >
                {akcja.label}
                <ArrowRight
                  aria-hidden="true"
                  size={16}
                  className="transition-transform duration-200 ease-apios group-hover:translate-x-1"
                />
              </Link>
            )}
          </div>

          {/* Postać w skali wzorca (system-app.pl): sięga niemal całej wysokości
              pasa i opiera się o jego dolną krawędź. Mniejsza gubi się obok
              nagłówka i wygląda jak przypadkowa naklejka. */}
          <Postac
            slug={postac}
            odbij={odbij}
            sizes="(min-width: 1280px) 420px, 340px"
            className="hidden self-end lg:block lg:h-[420px] lg:w-[340px] xl:h-[490px] xl:w-[400px]"
          />
        </div>
      </Container>
    </section>
  );
}
