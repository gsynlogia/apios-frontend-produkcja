"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { NavLink } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export interface MobileMenuProps {
  nav: readonly NavLink[];
  locale: Locale;
  quoteHref: string;
}

/**
 * Nawigacja na wąskich ekranach — przycisk otwierający pełnoekranowy panel.
 *
 * Jedyny fragment nagłówka wymagający kodu w przeglądarce; reszta nagłówka
 * pozostaje komponentem serwerowym, żeby nie wysyłać na łącze więcej skryptu,
 * niż potrzeba do otwarcia jednego panelu.
 */
export function MobileMenu({ nav, locale, quoteHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // Zablokowanie przewijania tła, gdy panel jest otwarty — inaczej strona
  // przesuwa się pod panelem przy przeciągnięciu palcem.
  useEffect(() => {
    if (!open) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Zamknięcie klawiszem Escape — wymóg obsługi z klawiatury.
  useEffect(() => {
    if (!open) {
      return;
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? UI.close[locale] : UI.menu[locale]}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-sm border border-line-2 text-ink transition-colors duration-200 ease-apios hover:border-ink"
      >
        {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-card",
          "px-[var(--apios-gutter)] py-8",
        )}
      >
        <nav aria-label={UI.menu[locale]}>
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 text-[19px] text-ink transition-colors duration-200 ease-apios hover:text-accent"
                >
                  {item.label[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href={quoteHref}
          onClick={() => setOpen(false)}
          className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-accent px-[18px] py-[13px] text-[15px] font-medium text-white transition-colors duration-200 ease-apios hover:bg-accent-2"
        >
          {UI.getQuote[locale]}
        </Link>
      </div>
    </div>
  );
}
