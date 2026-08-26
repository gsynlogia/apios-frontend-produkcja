import { ArrowRight } from "lucide-react";
import { HeroBg } from "@/components/HeroBg";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

export interface ShowcaseAction {
  href: string;
  label: string;
}

export interface ShowcaseProps {
  eyebrow?: string;
  title: string;
  lead: string;
  /** Slug zdjęcia w `public/images/hero/` — bez przedrostka `slide-`. */
  image: string;
  imageAlt: string;
  /** Odwraca kolejność: zdjęcie po lewej, treść po prawej. */
  reverse?: boolean;
  action?: ShowcaseAction;
  /** Krótkie punkty pod zdaniem wprowadzającym. */
  bullets?: readonly string[];
  /**
   * Krótki komunikat nakładany na zdjęcie — pokazuje usługę „w działaniu".
   *
   * Powód: sama fotografia mówi „tu pracują ludzie", ale nie mówi, co z tego
   * ma klient. Pigułka z konkretem robi ze zdjęcia scenę z produktem w środku.
   */
  plakietka?: string;
  /** Kadr zdjęcia w kształcie nietypowym zamiast prostokąta. */
  luk?: boolean;
  id?: string;
}

/**
 * Szeroki blok „treść obok zdjęcia" w jednej wspólnej ramie.
 *
 * Powód obecności: serwis złożony wyłącznie z nagłówka i siatki kafli czyta się
 * jak spis treści — każda sekcja ma identyczny rytm, więc oko nie ma się gdzie
 * zatrzymać. Ten blok łamie ten rytm raz na kilka sekcji i wpuszcza na stronę
 * fotografię, nie tracąc miejsca na treść.
 *
 * Zdjęcie jest ładowane leniwie i zawsze stoi poniżej pierwszego ekranu —
 * nie bierze udziału w wyścigu o czas wyświetlenia największego elementu.
 */
export function Showcase({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  reverse = false,
  action,
  bullets,
  plakietka,
  luk = false,
  id,
}: ShowcaseProps) {
  return (
    <section id={id} className="bg-page py-[var(--apios-section-y)]">
      <Container>
        <div className="apios-rise overflow-hidden rounded-xl border border-line bg-card shadow-card">
          <div className="grid items-stretch lg:grid-cols-2">
            <div
              className={cn(
                "flex flex-col justify-center p-8 sm:p-12 lg:p-14",
                reverse && "lg:order-2",
              )}
            >
              {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}

              <h2 className={cn("text-[clamp(26px,2.9vw,40px)]", eyebrow && "mt-5")}>{title}</h2>

              <p className="mt-5 max-w-[52ch] text-[clamp(15px,1.15vw,17px)] text-ink-2">{lead}</p>

              {bullets && bullets.length > 0 ? (
                <ul className="mt-7 grid gap-3">
                  {bullets.map((punkt) => (
                    <li key={punkt} className="flex items-start gap-3 text-[14.5px] text-ink-2">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {punkt}
                    </li>
                  ))}
                </ul>
              ) : null}

              {action ? (
                <Link
                  href={action.href}
                  prefetch={false}
                  className="group mt-9 inline-flex w-fit items-center gap-2 text-[14px] font-medium text-accent transition-colors duration-200 ease-apios hover:text-accent-2"
                >
                  {action.label}
                  <ArrowRight
                    aria-hidden="true"
                    size={15}
                    className="transition-transform duration-200 ease-apios group-hover:translate-x-1"
                  />
                </Link>
              ) : null}
            </div>

            {/* Minimalna wysokość trzyma proporcje kadru, gdy kolumna z tekstem
                jest krótsza od zdjęcia — inaczej na dużych ekranach zdjęcie
                spłaszcza się do paska. */}
            {/* Opakowanie BEZ przycinania — plakietka leży poza kadrem zdjęcia.
                Wcześniej stała w środku i łuk ucinał jej lewą część razem
                z połową napisu. */}
            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <div
                className={cn(
                  "absolute inset-0 overflow-hidden bg-tint",
                  luk && "apios-kadr-narozny inset-6 lg:inset-10",
                )}
              >
                <HeroBg
                  slug={image}
                  alt={imageAlt}
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
                />
              </div>

              {plakietka === undefined ? null : (
                <span className="absolute bottom-4 left-1/2 z-10 inline-flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 rounded-full bg-card px-4 py-2 text-center text-[13px] font-medium text-ink shadow-float lg:bottom-3">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-green" />
                  {plakietka}
                </span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
