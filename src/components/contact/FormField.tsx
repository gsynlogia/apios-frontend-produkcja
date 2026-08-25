import { cn } from "@/lib/utils";

/**
 * Pojedyncze pole formularza: etykieta, kontrolka, komunikat błędu.
 *
 * Powód obecności: te same trzy elementy powtarzają się w formularzu pięć razy.
 * Trzymane osobno gwarantują, że każde pole ma etykietę powiązaną z kontrolką
 * (bez tego czytnik ekranu mówi „pole edycji” i nic więcej) oraz że komunikat
 * błędu jest z nią związany atrybutem `aria-describedby`.
 */

const POLE_BAZA =
  "w-full rounded-md border bg-sunken px-4 py-3.5 text-[15px] text-ink transition-colors duration-200 ease-apios placeholder:text-ink-3/70 focus:outline-none focus:ring-2 focus:ring-accent/25";

export interface FormFieldProps {
  id: string;
  label: string;
  /** Dopisek przy etykiecie, np. „nieobowiązkowe”. */
  hint?: string;
  error?: string;
  children: (klasa: string, opis: string | undefined) => React.ReactNode;
}

export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  const idBledu = `${id}-blad`;
  const klasa = cn(POLE_BAZA, error === undefined ? "border-line-2" : "border-danger");

  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-[14px] font-medium text-ink">
        {label}
        {hint === undefined ? null : (
          <span className="text-[12.5px] font-normal text-ink-3">{hint}</span>
        )}
      </label>

      {children(klasa, error === undefined ? undefined : idBledu)}

      {error === undefined ? null : (
        <p id={idBledu} className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
