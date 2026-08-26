import { ArrowRight, Check } from "lucide-react";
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
  /**
   * Konkrety wypełniające przestrzeń między tekstem a postacią.
   *
   * Bez nich pas rozpada się na dwie połowy z dziurą pośrodku — a to właśnie
   * ta dziura sprawia, że układ wygląda na niedokończony.
   */
  punkty?: readonly string[];
  /** Powierzchnia pasa — dobierana tak, by odcinał się od sąsiadów. */
  tlo?: "tint" | "sunken";
  /**
   * Postać przebija górną i dolną krawędź tła.
   *
   * Powód: postać wycięta z tła, która kończy się dokładnie na krawędzi pasa,
   * wygląda jak naklejka przyklejona do prostokąta. Gdy głowa wychodzi ponad
   * tło, a nogi schodzą poniżej, człowiek stoi W scenie, a nie na niej.
   *
   * Wyłączane tam, gdzie nad pasem stoi już nagłówek strony i wystająca głowa
   * wchodziłaby mu w drogę (zakładka kontaktu).
   */
  wystaje?: boolean;
  className?: string;
}

export function PasZPostacia({
  kicker,
  title,
  lead,
  postac,
  odbij = false,
  akcja,
  punkty,
  tlo = "tint",
  wystaje = true,
  className,
}: PasZPostaciaProps) {
  return (
    <section
      className={cn(
        tlo === "tint" ? "bg-tint" : "bg-sunken",
        // Miejsce nad i pod pasem, w które postać ma czym wystawać. Bez tego
        // wchodziłaby na treść sąsiednich sekcji.
        wystaje && "lg:mb-[170px] lg:mt-[90px] xl:mb-[200px] xl:mt-[105px]",
        className,
      )}
    >
      <Container>
        {/* Postać opiera się o dolną krawędź pasa, więc kolumna z tekstem ma
            własny odstęp od dołu, a kolumna z postacią nie ma go wcale. */}
        {/* Trzy strefy zamiast dwóch: tekst, konkrety, postać. Przy dwóch
            kolumnach między nagłówkiem a postacią zostawała pusta przestrzeń
            na pół ekranu i pas rozpadał się na dwie niezwiązane połowy. */}
        <div className="grid items-end gap-6 lg:min-h-[520px] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.9fr)] lg:gap-10 xl:min-h-[580px]">
          <div className="py-12 lg:py-20">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
              {kicker}
            </p>
            <h2 className="mt-3 text-[clamp(24px,2.6vw,36px)]">{title}</h2>
            <p className="mt-4 max-w-[46ch] text-[clamp(15px,1.15vw,17px)] text-ink-2">{lead}</p>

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

          {punkty === undefined ? null : (
            <ul className="hidden self-center py-12 lg:grid lg:w-[240px] lg:gap-3 xl:w-[280px]">
              {punkty.map((punkt) => (
                <li
                  key={punkt}
                  className="flex items-start gap-2.5 rounded-lg bg-card/70 px-4 py-3 text-[13.5px] leading-relaxed text-ink shadow-card"
                >
                  <Check aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-green" />
                  {punkt}
                </li>
              ))}
            </ul>
          )}

          {/* Postać w skali wzorca (system-app.pl): sięga niemal całej wysokości
              pasa i opiera się o jego dolną krawędź. */}
          {wystaje ? (
            // Postać kotwiczona do dolnej krawędzi pasa i wychodząca ponad
            // górną. Kolumna zostaje pusta, żeby siatka nie próbowała jej
            // przydzielić wysokości.
            <div className="relative hidden w-[280px] lg:block xl:w-[420px]">
              <Postac
                slug={postac}
                odbij={odbij}
                krawedz={odbij ? "lewa" : "prawa"}
                sizes="(min-width: 1280px) 460px, 380px"
                /* Głowa wychodzi ponad tło tylko lekko, a dolna część ciała
                   schodzi poniżej o mniej więcej ćwierć wysokości pasa. Przy
                   równym wystawaniu z obu stron postać wyglądała na przesuniętą
                   w górę, zamiast stać w scenie. */
                className="pointer-events-none absolute bottom-[-150px] left-0 top-[-70px] w-full xl:bottom-[-180px] xl:top-[-85px]"
              />
            </div>
          ) : (
            <Postac
              slug={postac}
              odbij={odbij}
              krawedz={odbij ? "lewa" : "prawa"}
              sizes="(min-width: 1280px) 520px, 400px"
              className="hidden self-end lg:block lg:h-[480px] xl:h-[540px]"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
