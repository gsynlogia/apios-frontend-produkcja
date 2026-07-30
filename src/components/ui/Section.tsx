import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Powierzchnia sekcji. Strona układa się z naprzemiennych pasów: kremowego
 * tła strony i białych bloków wydzielonych kreską. Ciemny granat zarezerwowany
 * jest dla wezwań do działania.
 */
export type SectionSurface = "page" | "card" | "tint" | "deep";

export interface SectionProps {
  children: React.ReactNode;
  surface?: SectionSurface;
  /** Kreska u góry i u dołu — domyślna dla pasów białych. */
  bordered?: boolean;
  /** Wyłącza pionowy rytm, gdy sekcja sama zarządza odstępami (np. hero). */
  flush?: boolean;
  id?: string;
  className?: string;
  /** Etykieta dla czytników ekranu, gdy sekcja nie ma widocznego nagłówka. */
  ariaLabel?: string;
  /** Etykieta przez powiązanie z istniejącym nagłówkiem. */
  ariaLabelledBy?: string;
}

const SURFACE: Record<SectionSurface, string> = {
  page: "bg-page text-ink",
  card: "bg-card text-ink",
  tint: "bg-tint text-ink",
  deep: "bg-deep text-on-deep",
};

const BORDER: Record<SectionSurface, string> = {
  page: "border-y border-line",
  card: "border-y border-line",
  tint: "border-y border-tint-2",
  deep: "border-y border-line-deep",
};

/**
 * Pas treści na całą szerokość ekranu z jednolitym rytmem pionowym.
 *
 * Powód obecności: odstęp nad i pod sekcją to jedna z dwóch rzeczy (obok
 * szerokości treści), które najszybciej psują spójność strony, gdy każdy
 * ekran ustala je osobno. Tutaj wartość jest jedna — token `--apios-section-y`.
 */
export function Section({
  children,
  surface = "page",
  bordered = false,
  flush = false,
  id,
  className,
  ariaLabel,
  ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        SURFACE[surface],
        bordered && BORDER[surface],
        !flush && "py-[var(--apios-section-y)]",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
