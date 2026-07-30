"use client";

/**
 * LocaleSwitcher — przycisk przelaczania PL/EN (Faza 4.8).
 *
 * Renderuje przeciwny locale (na PL stronie pokazuje "EN", na EN pokazuje "PL")
 * + linkuje do tej samej sciezki w drugim locale.
 *
 * Uzywany w Header.tsx z lewej strony przycisku "Skontaktuj sie".
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

export interface LocaleSwitcherProps {
  /** Bieżący język — podawany z serwera, żeby nie ciągnąć biblioteki tłumaczeń do przeglądarki. */
  currentLocale: Locale;
}

export function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const pathname = usePathname() || "/";

  // Targetowy locale = ten drugi.
  const targetLocale = locales.find((l) => l !== currentLocale) ?? "en";

  // Buduj sciezke w drugim locale (ADR 0003 c2 — PL bez prefiksu, EN z `/en/`).
  const pathWithoutLocale = locales.reduce((p, l) => {
    if (p === `/${l}`) {return "/";}
    if (p.startsWith(`/${l}/`)) {return p.slice(`/${l}`.length);}
    return p;
  }, pathname);

  const targetHref =
    targetLocale === "pl"
      ? pathWithoutLocale
      : `/${targetLocale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;

  return (
    <Link
      href={targetHref}
      hrefLang={targetLocale}
      aria-label={
        targetLocale === "en" ? "Switch to English" : "Przełącz na polski"
      }
      className="inline-flex h-[26px] min-w-[34px] items-center justify-center rounded-xs border border-line-2 px-2 font-mono text-[11px] tracking-[0.1em] text-ink-3 transition-colors duration-200 ease-apios hover:border-ink hover:text-ink"
    >
      {targetLocale.toUpperCase()}
    </Link>
  );
}
