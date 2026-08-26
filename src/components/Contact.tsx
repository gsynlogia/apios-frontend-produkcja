import { Check, Mail, MapPin, Phone } from "lucide-react";
import { SITE, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI, ui } from "@/content/ui";
import { ContactForm } from "./contact/ContactForm";
import { MapaSiedziby } from "./MapaSiedziby";
import { Postac } from "./Postac";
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
 * Kolumna obok formularza: postać, konkrety i dane kontaktowe.
 *
 * 🔴 Postać stoi W TYM SAMYM RZĘDZIE co formularz, nie nad nim. Wcześniej pas
 * z konsultantką był osobną sekcją u góry, przez co patrzyła w pustkę zamiast
 * na to, co ma pokazać. Tutaj formularz jest tuż obok niej i wysokości obu
 * kolumn same się równają — bez dziury po żadnej stronie.
 */
function KolumnaZOsoba({ locale }: { locale: Locale }) {
  const punkty = [
    UI.contactPersonPoint1[locale],
    UI.contactPersonPoint2[locale],
    UI.contactPersonPoint3[locale],
  ];

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="relative overflow-hidden rounded-xl bg-tint px-6 pt-7">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
          {UI.contactPersonKicker[locale]}
        </p>
        <h2 className="mt-2.5 text-[clamp(19px,1.9vw,25px)]">{UI.contactPersonTitle[locale]}</h2>
        <p className="mt-3 text-[14px] leading-relaxed text-ink-2">
          {UI.contactPersonLead[locale]}
        </p>

        <ul className="mt-5 grid gap-2">
          {punkty.map((punkt) => (
            <li key={punkt} className="flex items-start gap-2.5 text-[13.5px] text-ink">
              <Check aria-hidden="true" size={15} className="mt-0.5 shrink-0 text-green" />
              {punkt}
            </li>
          ))}
        </ul>

        {/* Postać opiera się o dolną krawędź kafla i jest zwrócona w stronę
            formularza, czyli w lewo. Odbicie robi to bez nowego zdjęcia. */}
        <Postac
          slug="konsultantka-sluchawki"
          odbij
          sizes="(min-width: 1280px) 360px, 300px"
          className="mx-auto mt-4 hidden h-[300px] w-[250px] sm:block lg:h-[340px] lg:w-[280px] xl:h-[380px] xl:w-[320px]"
        />
      </div>

      <DaneKontaktowe locale={locale} />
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
    <>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-xl border border-line bg-card p-6 shadow-card sm:p-8 lg:p-10">
            <h2 className="text-[clamp(21px,2.2vw,28px)]">{UI.formHeading[locale]}</h2>
            <p className="mt-3 max-w-[52ch] text-[15px] text-ink-2">{UI.formLead[locale]}</p>

            <div className="mt-8">
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <KolumnaZOsoba locale={locale} />
        </div>
      </div>

      {/* Mapa pod spodem, na całą szerokość — obok formularza zabierała miejsce
          postaci, a sama nic nie zyskiwała na wąskiej kolumnie. */}
      <div className="mt-10">
        <MapaSiedziby locale={locale} />
      </div>
    </>
  );
}
