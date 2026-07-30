import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

/**
 * Bootstrap tlumaczen per request (next-intl 4.x).
 * Lacza z `withNextIntl()` w `next.config.ts` (sciezka domyslna `./src/i18n/request.ts`).
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages = (await import(`./messages/${locale}.ts`)).default;

  return {
    locale,
    messages,
  };
});
