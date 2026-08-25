import Image from "next/image";
import { MAIN_NAV, SITE } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { Container } from "./ui/Container";

export interface HeaderProps {
  locale: Locale;
}

/** Proporcje logotypu wprost z pliku SVG (1626 × 311) — bez tego układ skacze. */
const LOGO_WIDTH = 115;
const LOGO_HEIGHT = 22;

/** Główne wezwanie do działania prowadzi na formularz kontaktu. */
const QUOTE_HREF = "/kontakt";

/**
 * Nagłówek serwisu — przyklejony do góry, z nawigacją, telefonem,
 * przełącznikiem języka i głównym wezwaniem do działania.
 *
 * Komponent serwerowy. Kodu w przeglądarce wymagają wyłącznie menu na wąskich
 * ekranach i przełącznik języka — reszta nagłówka trafia do przeglądarki
 * jako gotowy HTML.
 */
export function Header({ locale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card">
      <Container className="flex h-[72px] items-center gap-[clamp(20px,4vw,56px)]">
        <Link href="/" aria-label={SITE.name} className="flex shrink-0 items-center">
          <Image
            src="/apios-logo-black.svg"
            alt={SITE.name}
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            priority
            className="block h-[22px] w-auto"
          />
        </Link>

        <nav
          aria-label={UI.menu[locale]}
          className="ml-auto hidden items-center gap-[clamp(14px,2vw,30px)] lg:flex"
        >
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="whitespace-nowrap text-[14.5px] font-medium text-ink-2 transition-colors duration-200 ease-apios hover:text-accent"
            >
              {item.label[locale]}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3.5 lg:ml-0 lg:border-l lg:border-line lg:pl-[clamp(8px,2vw,22px)]">
          {/* Numer pojawia się dopiero wtedy, gdy jest wpisany w `content/site.ts`.
              Dopóki go nie znamy, nagłówek go nie pokazuje — zamiast numeru
              zastępczego, który ktoś mógłby wybrać. */}
          {SITE.phone !== null && SITE.phoneHref !== null ? (
            <a
              href={`tel:${SITE.phoneHref}`}
              className="hidden whitespace-nowrap font-mono text-[12.5px] text-ink-2 transition-colors duration-200 ease-apios hover:text-accent xl:inline"
            >
              {SITE.phone}
            </a>
          ) : null}
          <LocaleSwitcher currentLocale={locale} />
          <Link
            href={QUOTE_HREF}
            className="hidden whitespace-nowrap rounded-md bg-accent px-[18px] py-[11px] text-[14px] font-medium text-white transition-colors duration-200 ease-apios hover:bg-accent-2 sm:inline-flex"
          >
            {UI.getQuote[locale]}
          </Link>
          <MobileMenu nav={MAIN_NAV} locale={locale} quoteHref={QUOTE_HREF} />
        </div>
      </Container>
    </header>
  );
}
