import type { Locale } from "@/content/types";
import type { MetricPanel } from "@/domain/metrics";
import { cn } from "@/lib/utils";

export interface MetricPanelViewProps {
  panel: MetricPanel;
  locale: Locale;
  /** Wariant na ciemnym granacie. */
  onDeep?: boolean;
  className?: string;
}

const LABEL = "font-mono text-[10.5px] uppercase tracking-[0.18em]";

/**
 * Panel metryk — tytuł, wiersze „etykieta / wartość / pasek" i przypis.
 *
 * Paski są oznaczone jako ozdobne (`aria-hidden`), ponieważ ta sama informacja
 * stoi obok jako tekst. Bez tego czytnik ekranu odczytywałby każdą wartość
 * dwa razy.
 */
export function MetricPanelView({ panel, locale, onDeep = false, className }: MetricPanelViewProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-6",
        onDeep ? "border-line-deep bg-deep-soft" : "border-line bg-card shadow-float",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <p className={cn(LABEL, onDeep ? "text-on-deep-2" : "text-ink-3")}>{panel.titleFor(locale)}</p>
        <span aria-hidden="true" className="size-[6px] rounded-full bg-accent" />
      </div>

      {/* Lista pozycji, nie lista definicji: pasek postępu musi stać w tym samym
          wierszu co etykieta i wartość, a reguła dostępności dla `<dl>` dopuszcza
          wewnątrz wyłącznie pary `<dt>`/`<dd>`. */}
      <ul className="mt-6 space-y-5">
        {panel.rows.map((row) => (
          <li key={row.label.pl}>
            <div className="flex items-baseline justify-between gap-4">
              <span className={cn(LABEL, onDeep ? "text-on-deep-2" : "text-ink-3")}>
                {row.labelFor(locale)}
              </span>
              <span
                className={cn(
                  "font-mono text-[12px] font-medium tabular-nums",
                  onDeep ? "text-on-deep" : "text-ink",
                )}
              >
                {row.value}
              </span>
            </div>
            <span
              aria-hidden="true"
              className={cn("mt-2 block h-[2px] w-full", onDeep ? "bg-white/15" : "bg-fill")}
            >
              <span
                className="apios-bar block h-full bg-accent"
                style={{ width: `${row.percent}%` }}
              />
            </span>
          </li>
        ))}
      </ul>

      {panel.noteFor(locale) ? (
        <p
          className={cn(
            "mt-6 border-t pt-4 font-mono text-[10.5px] tracking-[0.12em]",
            onDeep ? "border-line-deep text-on-deep-2" : "border-line text-ink-3",
          )}
        >
          {panel.noteFor(locale)}
        </p>
      ) : null}
    </div>
  );
}
