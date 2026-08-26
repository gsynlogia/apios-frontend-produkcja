import { Mail, MapPin, Phone } from "lucide-react";
import { SITE, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI, ui } from "@/content/ui";
import { ContactForm } from "./contact/ContactForm";
import { HeroBg } from "./HeroBg";
import { MapaSiedziby } from "./MapaSiedziby";
import { Eyebrow } from "./ui/Eyebrow";

/** Wspólny wygląd odnośników kontaktowych — trzy razy ten sam układ. */
const KAFELEK_KONTAKTU =
  "flex items-center gap-3 text-[15px] text-ink transition-colors duration-200 ease-apios hover:text-accent";
const IKONA_KONTAKTU =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-tint";

function DaneKontaktowe({ locale }: { locale: Locale }) {
  const t = ui(locale);

  return (
    <div>
      <Eyebrow>{t("contact")}</Eyebrow>

      <ul className="mt-6 space-y-3">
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

/**
 * Zdjęcie osoby obok danych kontaktowych.
 *
 * Powód obecności: kolumna z adresem i mailem to sam tekst — poprawny i zimny.
 * Twarz człowieka mówi w tym miejscu więcej niż jeszcze jedno zdanie: po drugiej
 * stronie formularza ktoś siedzi. Kadr w kształcie łuku, a nie prostokąta,
 * bo prostokąt obok prostokąta znowu daje układ tabeli.
 */
function OsobaKontaktowa({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center gap-5 rounded-xl bg-tint p-5">
      <div className="apios-kadr-luk relative size-[128px] shrink-0 overflow-hidden bg-card">
        <HeroBg slug="osoba-kontakt" alt={UI.contactPersonAlt[locale]} sizes="128px" />
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
          {UI.contactPersonKicker[locale]}
        </p>
        <p className="mt-2 font-display text-[17px] font-semibold text-ink">
          {UI.contactPersonTitle[locale]}
        </p>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">
          {UI.contactPersonLead[locale]}
        </p>
      </div>
    </div>
  );
}

export interface ContactProps {
  locale: Locale;
}

/**
 * Strona kontaktu: dane firmy, mapa z siedzibą i formularz.
 *
 * Formularz wrócił 2026-08-26 na polecenie Szymona — tym razem naprawdę
 * wysyła wiadomość (trasa `/api/kontakt` i poczta Postmark), więc nie jest
 * ozdobą. Odnośnik `mailto:` zostaje obok dla tych, którzy wolą własny program
 * pocztowy.
 *
 * `locale` przychodzi z serwera — dzięki temu komponent nie potrzebuje
 * w przeglądarce biblioteki tłumaczeń.
 */
export function Contact({ locale }: ContactProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Formularz po lewej, bo to on jest tu do zrobienia. Dane i mapa idą
          w węższej kolumnie obok, jedno pod drugim — wcześniej dane stały
          samotnie naprzeciw mapy i po lewej zostawało pół ekranu pustki,
          a formularz czekał dopiero pod tym wszystkim. */}
      <div className="min-w-0 lg:col-span-7">
        <div className="rounded-xl border border-line bg-card p-6 shadow-card sm:p-8 lg:p-10">
          <h2 className="text-[clamp(21px,2.2vw,28px)]">{UI.formHeading[locale]}</h2>
          <p className="mt-3 max-w-[52ch] text-[15px] text-ink-2">{UI.formLead[locale]}</p>

          <div className="mt-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-8 lg:col-span-5">
        <OsobaKontaktowa locale={locale} />
        <DaneKontaktowe locale={locale} />
        <MapaSiedziby locale={locale} />
      </div>
    </div>
  );
}
