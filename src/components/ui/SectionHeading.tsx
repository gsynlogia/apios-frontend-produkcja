import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

export interface SectionHeadingProps {
  /** Nadtytuł — krótka etykieta nad nagłówkiem. */
  eyebrow?: string;
  title: string;
  /** Zdanie wprowadzające pod nagłówkiem lub obok niego. */
  lead?: string;
  /** Wariant na ciemnym tle. */
  onDeep?: boolean;
  /**
   * Układ dwukolumnowy: nagłówek po lewej, zdanie wprowadzające po prawej.
   * Na wąskich ekranach zawsze schodzi do jednej kolumny.
   */
  split?: boolean;
  /** Identyfikator nagłówka — do powiązania z `aria-labelledby` sekcji. */
  id?: string;
  className?: string;
}

/** Jedna skala nagłówka sekcji dla całego serwisu. */
// Skala złagodzona 2026-08-26: 52 px u góry sekcji krzyczało nad resztą
// strony i wymuszało wielkie odstępy, żeby nagłówek miał gdzie oddychać.
const TITLE_SIZE = "text-[clamp(28px,3.2vw,44px)]";
const LEAD_SIZE = "text-[clamp(15.5px,1.2vw,18px)]";

/**
 * Nagłówek sekcji: nadtytuł, tytuł i zdanie wprowadzające.
 *
 * Powód obecności: ten sam zestaw trzech elementów otwiera każdą sekcję
 * serwisu. Gdyby budował go każdy ekran osobno, rozmiary i odstępy zaczęłyby
 * się różnić o kilka pikseli — a to widać zaraz po zejściu ze strony głównej.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  onDeep = false,
  split = false,
  id,
  className,
}: SectionHeadingProps) {
  const heading = (
    <div>
      {eyebrow ? <Eyebrow onDeep={onDeep}>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={cn(TITLE_SIZE, eyebrow && "mt-5", onDeep && "text-on-deep")}>
        {title}
      </h2>
    </div>
  );

  const paragraph = lead ? (
    <p className={cn(LEAD_SIZE, onDeep ? "text-on-deep-2" : "text-ink-2", "max-w-[62ch]")}>{lead}</p>
  ) : null;

  if (split) {
    return (
      <div className={cn("grid gap-8 md:grid-cols-2 md:items-end", className)}>
        {heading}
        {paragraph}
      </div>
    );
  }

  return (
    <div className={cn("max-w-[62ch]", className)}>
      {heading}
      {paragraph ? <div className="mt-5">{paragraph}</div> : null}
    </div>
  );
}
