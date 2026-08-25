import { cn } from "@/lib/utils";

export interface EyebrowProps {
  children: React.ReactNode;
  /** Wariant na ciemnym tle — zmienia kolor tekstu, nie układ. */
  onDeep?: boolean;
  /** Kropka akcentu przed tekstem; wyłączana tam, gdzie byłaby szumem. */
  marker?: boolean;
  className?: string;
}

/**
 * Nadtytuł sekcji — krótka etykieta w miękkiej plakietce.
 *
 * Powód obecności: wprowadza sekcję, zanim padnie nagłówek, i robi to
 * na tyle cicho, żeby nie konkurować z nim o uwagę.
 *
 * Kształt zmieniony 2026-08-26: wersaliki z kwadratem akcentu czytały się
 * jak etykieta w dokumentacji technicznej. Zaokrąglona plakietka na jasnym
 * błękicie mówi to samo, ale przyjaźniej. Kropka jest czysto ozdobna
 * i ukryta przed czytnikami ekranu.
 */
export function Eyebrow({ children, onDeep = false, marker = true, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em]",
        onDeep ? "bg-white/10 text-on-deep-2" : "bg-tint text-accent",
        className,
      )}
    >
      {marker ? (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-[5px] shrink-0 rounded-full",
            onDeep ? "bg-accent-soft" : "bg-accent",
          )}
        />
      ) : null}
      {children}
    </p>
  );
}
