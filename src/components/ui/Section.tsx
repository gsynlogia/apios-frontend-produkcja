import { cn } from "@/lib/utils";
import { Container } from "./Container";

/**
 * Powierzchnia sekcji. Strona układa się z kremowego tła i białych albo
 * błękitnych bloków, które na nim leżą. Ciemny granat zarezerwowany jest
 * dla wezwań do działania.
 */
export type SectionSurface = "page" | "card" | "tint" | "deep";

export interface SectionProps {
  children: React.ReactNode;
  surface?: SectionSurface;
  /**
   * Sekcja jako zaokrąglony blok wewnątrz strony zamiast pasa na całą szerokość.
   *
   * Powód: ciąg pasów rozciągniętych od krawędzi do krawędzi, rozdzielonych
   * kreskami, czytał się jak arkusz. Blok z widocznymi narożami mówi „to jest
   * osobna część", nie „to jest kolejny wiersz tabeli".
   */
  rounded?: boolean;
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
  rounded = false,
  flush = false,
  id,
  className,
  ariaLabel,
  ariaLabelledBy,
}: SectionProps) {
  const rytm = flush ? undefined : "py-[var(--apios-section-y)]";

  if (rounded) {
    return (
      <section
        id={id}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={cn("bg-page px-[var(--apios-gutter)] py-[clamp(6px,0.8vw,14px)]", className)}
      >
        <div
          className={cn(
            SURFACE[surface],
            "mx-auto w-full max-w-[var(--apios-content)] overflow-hidden rounded-xl px-[var(--apios-gutter)]",
            rytm,
          )}
        >
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(SURFACE[surface], rytm, className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
