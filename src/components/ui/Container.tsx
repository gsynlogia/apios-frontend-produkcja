import { cn } from "@/lib/utils";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Pas treści o stałej szerokości i marginesach bocznych.
 *
 * Powód obecności: szerokość treści i odstęp od krawędzi ekranu muszą być
 * identyczne w nagłówku, każdej sekcji i stopce — inaczej kolumny na kolejnych
 * ekranach delikatnie się przesuwają i strona traci pion. Wartości pochodzą
 * z tokenów `--apios-content` i `--apios-gutter`.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--apios-content)] px-[var(--apios-gutter)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
