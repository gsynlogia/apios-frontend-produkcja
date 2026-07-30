/**
 * Konfiguracja locales (Faza 4 i18n, ADR 0002 + 0003).
 * PL bez prefiksu (default), `/en/...` z prefiksem (localePrefix: 'as-needed').
 */
export const locales = ["pl", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pl";
