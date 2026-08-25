import { Mail, MapPin, Phone } from "lucide-react";
import { SITE, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { MapaSiedziby } from "./MapaSiedziby";
import { Eyebrow } from "./ui/Eyebrow";

/** Wspólny wygląd odnośników kontaktowych — trzy razy ten sam układ. */
const KAFELEK_KONTAKTU =
  "flex items-center gap-3 text-[15px] text-ink transition-colors duration-200 ease-apios hover:text-accent";
const IKONA_KONTAKTU =
  "flex size-10 shrink-0 items-center justify-center rounded-sm border border-line bg-card shadow-card";

function DaneKontaktowe({ locale }: { locale: Locale }) {
  const t = ui(locale);

  return (
    <div>
      <Eyebrow>{t("contact")}</Eyebrow>

      <h1 className="mt-5 text-[clamp(30px,3.6vw,48px)]">{t("contactTitle")}</h1>

      <p className="mt-5 max-w-[52ch] text-[clamp(15.5px,1.2vw,18px)] text-ink-2">
        {t("contactLead")}
      </p>

      <ul className="mt-9 space-y-3">
        <li>
          <a href={`mailto:${SITE.email}`} className={KAFELEK_KONTAKTU}>
            <span className={IKONA_KONTAKTU}>
              <Mail aria-hidden="true" size={17} className="text-accent" />
            </span>
            {SITE.email}
          </a>
        </li>
        {SITE.phone !== null && SITE.phoneHref !== null ? (
          <li>
            <a href={`tel:${SITE.phoneHref}`} className={KAFELEK_KONTAKTU}>
              <span className={IKONA_KONTAKTU}>
                <Phone aria-hidden="true" size={17} className="text-accent" />
              </span>
              {SITE.phone}
            </a>
          </li>
        ) : null}
        <li className="flex items-center gap-3 text-[15px] text-ink-2">
          <span className={IKONA_KONTAKTU}>
            <MapPin aria-hidden="true" size={17} className="text-accent" />
          </span>
          {adresJednolinijkowy()}
        </li>
      </ul>
    </div>
  );
}

export interface ContactProps {
  locale: Locale;
}

/**
 * Strona kontaktu: dane firmy obok mapy z siedzibą.
 *
 * Formularz stąd zniknął (2026-08-25, decyzja Szymona) — zapytania idą pocztą
 * i telefonem, a miejsce po nim zajmuje mapa, która mówi więcej niż pięć pól
 * do wypełnienia.
 *
 * `locale` przychodzi z serwera — dzięki temu komponent nie potrzebuje
 * w przeglądarce biblioteki tłumaczeń.
 */
export function Contact({ locale }: ContactProps) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <DaneKontaktowe locale={locale} />
      <MapaSiedziby locale={locale} />
    </div>
  );
}
