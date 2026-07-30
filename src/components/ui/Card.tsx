import { cn } from "@/lib/utils";

/**
 * Wygląd karty — jedno źródło prawdy dla całego serwisu.
 *
 * Powód obecności: kafel oferty, wpis bloga, realizacja, pakiet i kafel
 * technologii miały ten sam wygląd opisany pięć razy osobno. Przy pierwszej
 * zmianie (dodanie cienia) trzeba było pamiętać o pięciu plikach — i to jest
 * dokładnie ten rodzaj rozjazdu, który po miesiącu widać na ekranie.
 *
 * Karta stoi na trzech rzeczach: kresce, która rysuje kształt, płytkim cieniu,
 * który odrywa ją od tła, i zaokrągleniu. Sam obrys bez cienia daje wrażenie
 * arkusza kalkulacyjnego — to była główna uwaga do poprzedniej wersji serwisu.
 */
export const CARD_BASE = "rounded-lg border border-line bg-card shadow-card";

/**
 * Dodatek dla kart klikalnych: przy najechaniu karta unosi się o dwa piksele
 * i pogłębia cień. Ruch jest celowo ledwie zauważalny — ma sygnalizować, że
 * element reaguje, a nie przyciągać uwagę.
 *
 * `motion-reduce` wyłącza samo przesunięcie u osób, które prosiły system
 * o ograniczenie ruchu; cień i kolor kreski zostają, więc sygnał nie ginie.
 */
export const CARD_INTERACTIVE = cn(
  "transition-[box-shadow,border-color,transform] duration-200 ease-apios",
  "hover:-translate-y-0.5 hover:border-line-2 hover:shadow-raised",
  "motion-reduce:hover:translate-y-0",
);

export interface CardProps {
  children: React.ReactNode;
  /** Karta reagująca na najechanie — dla kafli będących odnośnikami. */
  interactive?: boolean;
  className?: string;
}

/** Karta nieklikalna: pakiet, cytat klienta, blok informacyjny. */
export function Card({ children, interactive = false, className }: CardProps) {
  return (
    <div className={cn(CARD_BASE, interactive && CARD_INTERACTIVE, className)}>{children}</div>
  );
}

/**
 * Klasy karty do użycia bezpośrednio na elemencie, który nie może być
 * opakowany — przede wszystkim na `<Link>`, gdzie dodatkowy element w środku
 * psułby obszar klikalny.
 */
export function cardClass(options?: { interactive?: boolean; className?: string }): string {
  return cn(CARD_BASE, options?.interactive && CARD_INTERACTIVE, options?.className);
}
