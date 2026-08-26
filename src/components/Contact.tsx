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
 * Pas powitalny strony kontaktu: konsultantka prezentuje dłonią to, co obok.
 *
 * Powód obecności i skali: na stronie kontaktu człowiek jest treścią, nie
 * ozdobą — to jedyne miejsce serwisu, gdzie odwiedzający ma zdecydować, czy
 * napisać do obcych ludzi. Postać w skali „od pasa w górę", stojąca TUŻ obok
 * tekstu, mówi to lepiej niż jakikolwiek nagłówek. Wzorzec: system-app.pl.
 *
 * Trzy konkrety między tekstem a postacią wypełniają przestrzeń, która przy
 * samym akapicie zieje pustką i rozrywa układ na dwie niezwiązane połowy.
 */
function PasKonsultantki({ locale }: { locale: Locale }) {
  const punkty = [
    UI.contactPersonPoint1[locale],
    UI.contactPersonPoint2[locale],
    UI.contactPersonPoint3[locale],
  ];

  return (
    <section className="overflow-hidden rounded-xl bg-tint">
      <div className="grid items-end gap-0 px-6 sm:px-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div className="py-10 lg:py-14">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
            {UI.contactPersonKicker[locale]}
          </p>
          <h2 className="mt-3 text-[clamp(22px,2.4vw,34px)]">
            {UI.contactPersonTitle[locale]}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-ink-2">
            {UI.contactPersonLead[locale]}
          </p>

          <ul className="mt-6 grid gap-2.5">
            {punkty.map((punkt) => (
              <li key={punkt} className="flex items-start gap-2.5 text-[14px] text-ink">
                <Check aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-green" />
                {punkt}
              </li>
            ))}
          </ul>
        </div>

        {/* Postać stoi tuż przy tekście — bez odstępu w siatce. Przerwa między
            nimi rozrywała pas na dwie niezwiązane połowy. */}
        <Postac
          slug="konsultantka-sluchawki"
          sizes="(min-width: 1280px) 460px, 380px"
          className="mx-auto hidden h-[380px] w-[300px] self-end sm:block lg:h-[440px] lg:w-[360px] xl:h-[500px] xl:w-[430px]"
        />
      </div>
    </section>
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
      <PasKonsultantki locale={locale} />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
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
        <DaneKontaktowe locale={locale} />
        <MapaSiedziby locale={locale} />
      </div>
    </div>
    </>
  );
}
