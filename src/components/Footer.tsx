import { Facebook, Linkedin } from "lucide-react";
import Image from "next/image";
import { OFFERS } from "@/content/offers";
import {
  FOOTER_LEGAL,
  FOOTER_RESOURCES,
  MAIN_NAV,
  SITE,
  adresJednolinijkowy,
  firmaZNip,
} from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "./ui/Button";
import { Container } from "./ui/Container";

export interface FooterProps {
  locale: Locale;
}

const COLUMN_TITLE = "font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3";
const COLUMN_LINK =
  "text-[14px] text-ink-2 transition-colors duration-200 ease-apios hover:text-accent";

/** Pozycje nawigacji, które w stopce powtarzać nie ma sensu — oferta ma własną kolumnę. */
const NAV_WITHOUT_OFFERS = MAIN_NAV.filter((item) => item.href !== "/oferta");

interface LinkColumnProps {
  id: string;
  title: string;
  links: readonly { href: string; label: string }[];
  children?: React.ReactNode;
}

/** Kolumna odnośników w stopce — nagłówek powiązany z listą przez `aria-labelledby`. */
function LinkColumn({ id, title, links, children }: LinkColumnProps) {
  return (
    <div>
      <nav aria-labelledby={id}>
        <h2 id={id} className={COLUMN_TITLE}>
          {title}
        </h2>
        <ul className="mt-5 space-y-2.5">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <Link href={link.href} prefetch={false} className={COLUMN_LINK}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </div>
  );
}

/**
 * Stopka serwisu — kontakt, pełna oferta, skróty i sprawy formalne.
 *
 * Rok w nocie o prawach autorskich powstaje w czasie budowania strony.
 * Strona jest statyczna, więc data odświeża się przy każdym wdrożeniu —
 * liczenie jej w przeglądarce oznaczałoby dosyłanie skryptu dla jednej liczby.
 */
export function Footer({ locale }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-card">
      <Container className="py-[clamp(50px,6vw,80px)]">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" aria-label={SITE.name} className="inline-flex">
              <Image
                src="/apios-logo-black.svg"
                alt={SITE.name}
                width={115}
                height={22}
                className="block h-[22px] w-auto"
              />
            </Link>
            <p className="mt-5 max-w-[36ch] text-[14px] text-ink-2">{SITE.tagline[locale]}</p>

            <address className="mt-6 space-y-1.5 not-italic">
              {SITE.phone !== null && SITE.phoneHref !== null ? (
                <a href={`tel:${SITE.phoneHref}`} className={`block font-mono text-[13px] ${COLUMN_LINK}`}>
                  {SITE.phone}
                </a>
              ) : null}
              <a href={`mailto:${SITE.email}`} className={`block font-mono text-[13px] ${COLUMN_LINK}`}>
                {SITE.email}
              </a>
              <p className="font-mono text-[13px] text-ink-3">
                {adresJednolinijkowy()}
              </p>
            </address>
          </div>

          <LinkColumn
            id="stopka-oferta"
            title={UI.allServices[locale]}
            links={OFFERS.map((offer) => ({
              href: `/oferta/${offer.slug}`,
              label: offer.title[locale],
            }))}
          />

          <LinkColumn
            id="stopka-firma"
            title={SITE.name}
            links={NAV_WITHOUT_OFFERS.map((item) => ({
              href: item.href,
              label: item.label[locale],
            }))}
          />

          <LinkColumn
            id="stopka-zasoby"
            title={locale === "pl" ? "Zasoby" : "Resources"}
            links={FOOTER_RESOURCES.map((item) => ({
              href: item.href,
              label: item.label[locale],
            }))}
          >
            <ButtonLink href="/kontakt" variant="primary" className="mt-7">
              {UI.getQuote[locale]}
            </ButtonLink>
          </LinkColumn>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[12px] text-ink-3">
            © {year} {firmaZNip()}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {FOOTER_LEGAL.map((item) => (
              <Link key={item.href} href={item.href} className="text-[13px] text-ink-3 transition-colors duration-200 ease-apios hover:text-accent">
                {item.label[locale]}
              </Link>
            ))}
            {/* Ikony profili pokazujemy dopiero, gdy prowadzą pod konkretny adres.
                Wcześniej wskazywały strony główne LinkedIna i Facebooka — czyli
                donikąd. */}
            {SITE.social.linkedin !== null ? (
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink-3 transition-colors duration-200 ease-apios hover:text-accent"
              >
                <Linkedin aria-hidden="true" size={17} />
              </a>
            ) : null}
            {SITE.social.facebook !== null ? (
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-ink-3 transition-colors duration-200 ease-apios hover:text-accent"
              >
                <Facebook aria-hidden="true" size={17} />
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </footer>
  );
}
