import { defineRouting } from "next-intl/routing";
import { locales, defaultLocale } from "./config";

/**
 * next-intl routing — c2 (PL bez prefiksu, /en/ z prefiksem).
 * ADR 0003.
 *
 * `localeDetection: false` (2026-05-05 fix): user wybiera locale przez LocaleSwitcher
 * (button PL/EN w Header). Bez tego middleware czytalo cookie NEXT_LOCALE i automatycznie
 * przekierowywalo na user-pref locale, co dezorientowalo po przelaczeniu (PL→EN→klik link
 * → znowu lecial na EN bo cookie). Teraz: locale na podstawie pathname tylko.
 */
export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
  localeDetection: false,
});
