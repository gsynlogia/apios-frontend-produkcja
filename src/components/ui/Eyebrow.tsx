import { cn } from "@/lib/utils";

export interface EyebrowProps {
  children: React.ReactNode;
  /** Wariant na ciemnym tle — zmienia kolor tekstu, nie układ. */
  onDeep?: boolean;
  /** Kwadrat akcentu przed tekstem; wyłączany tam, gdzie byłby szumem. */
  marker?: boolean;
  className?: string;
}

/**
 * Nadtytuł sekcji — krótka etykieta pisana wersalikami czcionką o stałej
 * szerokości znaku.
 *
 * Powód obecności: wprowadza sekcję, zanim padnie nagłówek, i robi to
 * na tyle cicho, żeby nie konkurować z nim o uwagę. Element czysto ozdobny
 * (kwadrat) jest ukryty przed czytnikami ekranu.
 */
export function Eyebrow({ children, onDeep = false, marker = true, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]",
        onDeep ? "text-on-deep-2" : "text-ink-3",
        className,
      )}
    >
      {marker ? (
        <span
          aria-hidden="true"
          className={cn("inline-block size-[6px] shrink-0", onDeep ? "bg-accent-soft" : "bg-accent")}
        />
      ) : null}
      {children}
    </p>
  );
}
