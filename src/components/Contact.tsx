"use client";

import { Send, Mail, Phone, MapPin } from "lucide-react";
import { useCallback, useState } from "react";
import { OFFERS } from "@/content/offers";
import { SITE, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { useToast } from "@/contexts/ToastContext";
import { Eyebrow } from "./ui/Eyebrow";

/** Wspólny wygląd odnośników kontaktowych — trzy razy ten sam układ. */
const KAFELEK_KONTAKTU =
  "flex items-center gap-3 text-[15px] text-ink transition-colors duration-200 ease-apios hover:text-accent";
const IKONA_KONTAKTU =
  "flex size-10 shrink-0 items-center justify-center rounded-sm border border-line bg-card shadow-card";

const POLE_KLASY =
  "w-full rounded-sm border border-line-2 bg-card px-4 py-2.5 text-ink transition-colors duration-200 ease-apios placeholder:text-ink-3 hover:border-ink focus:border-ink";

/** Wzorzec adresu e-mail — celowo prosty, bo pełna zgodność z RFC nie ma tu wartości. */
const WZORZEC_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Czas udawanej wysyłki w milisekundach (patrz komentarz w `wyslij`). */
const CZAS_WYSYLKI = 600;

const PUSTY_FORMULARZ = {
  name: "",
  email: "",
  phone: "",
  topic: "general",
  message: "",
};

type StanFormularza = typeof PUSTY_FORMULARZ;
type ZmianaPola = React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

interface PoleFormularzaProps {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

/**
 * Pole formularza: etykieta powiązana z kontrolką i miejsce na samą kontrolkę.
 *
 * Powstało z pięciu niemal identycznych bloków. Przy okazji wymusza powiązanie
 * etykiety z polem przez `htmlFor` — jego brak sprawiał, że czytnik ekranu nie
 * potrafił powiedzieć, co wpisać (usterka wykryta testem E2E 2026-07-30).
 */
function PoleFormularza({ id, label, required = false, children }: PoleFormularzaProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-ink">
        {label}
        {required ? " *" : null}
      </label>
      {children}
    </div>
  );
}

/**
 * Stan formularza wraz z walidacją i wysyłką.
 *
 * Wydzielony z komponentu, bo obsługa pól i reguły walidacji nie mają nic
 * wspólnego z tym, jak formularz wygląda — a razem dawały jedną funkcję na
 * ponad sto linii, w której trudno było znaleźć którekolwiek z dwojga.
 */
function useFormularzKontaktowy(locale: Locale) {
  const t = ui(locale);
  const { showToast } = useToast();
  const [wysylanie, setWysylanie] = useState(false);
  const [dane, setDane] = useState<StanFormularza>(PUSTY_FORMULARZ);

  const ustaw = useCallback(
    (pole: keyof StanFormularza) => (zdarzenie: ZmianaPola) => {
      const wartosc = zdarzenie.target.value;
      setDane((poprzednie) => ({ ...poprzednie, [pole]: wartosc }));
    },
    [],
  );

  /** Zwraca komunikat błędu albo `null`, gdy dane są poprawne. */
  const sprawdz = useCallback(
    (stan: StanFormularza): string | null => {
      if (!stan.name.trim() || !stan.email.trim() || !stan.message.trim()) {
        return t("formErr");
      }
      if (!WZORZEC_EMAIL.test(stan.email)) {
        return t("formErrEmail");
      }
      return null;
    },
    [t],
  );

  /** Składa treść wiadomości w postaci, którą przyjmie program pocztowy. */
  const zbudujTresc = useCallback(
    (stan: StanFormularza): string => {
      const obszar =
        OFFERS.find((oferta) => oferta.slug === stan.topic)?.title[locale] ?? t("topicGeneral");

      return [
        `${t("formName")}: ${stan.name}`,
        `${t("formEmail")}: ${stan.email}`,
        stan.phone.trim() ? `${t("formPhone")}: ${stan.phone}` : null,
        `${t("formTopic")}: ${obszar}`,
        "",
        stan.message,
      ]
        .filter((wiersz) => wiersz !== null)
        .join("\n");
    },
    [locale, t],
  );

  const wyslij = useCallback(
    (zdarzenie: React.FormEvent) => {
      zdarzenie.preventDefault();

      // Formularz ma `noValidate`, więc walidację prowadzimy sami — natywne
      // dymki przeglądarki nie dają się przetłumaczyć ani ostylować.
      const blad = sprawdz(dane);
      if (blad !== null) {
        showToast(blad, "error");
        return;
      }

      // Serwis nie ma warstwy serwerowej ani własnego nadawcy poczty, więc
      // wiadomość powstaje po stronie użytkownika i trafia do jego programu
      // pocztowego. Poprzednia wersja pokazywała potwierdzenie wysyłki, choć
      // nic nie wychodziło — zgłoszenia przepadały, a użytkownik był pewien,
      // że napisał. To było gorsze niż brak formularza.
      setWysylanie(true);
      const temat = encodeURIComponent(`${t("formMailSubject")} — ${dane.name}`);
      const tresc = encodeURIComponent(zbudujTresc(dane));
      window.location.href = `mailto:${SITE.email}?subject=${temat}&body=${tresc}`;

      setTimeout(() => {
        setWysylanie(false);
        showToast(t("formOpenMail"), "success");
        setDane(PUSTY_FORMULARZ);
      }, CZAS_WYSYLKI);
    },
    [dane, showToast, sprawdz, t, zbudujTresc],
  );

  return { dane, wysylanie, ustaw, wyslij };
}

/** Lewa kolumna: nagłówek strony i trzy drogi kontaktu. */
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

/** Prawa kolumna: pola formularza. */
function FormularzKontaktowy({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const { dane, wysylanie, ustaw, wyslij } = useFormularzKontaktowy(locale);

  return (
    <form
      onSubmit={wyslij}
      noValidate
      className="space-y-4 rounded-lg border border-line bg-sunken p-6 shadow-card lg:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PoleFormularza id="pole-imie" label={t("formName")} required>
          <input id="pole-imie" className={POLE_KLASY} value={dane.name} onChange={ustaw("name")} required />
        </PoleFormularza>
        <PoleFormularza id="pole-email" label={t("formEmail")} required>
          <input
            id="pole-email"
            type="email"
            className={POLE_KLASY}
            value={dane.email}
            onChange={ustaw("email")}
            required
          />
        </PoleFormularza>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <PoleFormularza id="pole-telefon" label={t("formPhone")}>
          <input id="pole-telefon" className={POLE_KLASY} value={dane.phone} onChange={ustaw("phone")} />
        </PoleFormularza>
        <PoleFormularza id="pole-obszar" label={t("formTopic")}>
          <select id="pole-obszar" className={POLE_KLASY} value={dane.topic} onChange={ustaw("topic")}>
            <option value="general">{t("topicGeneral")}</option>
            {OFFERS.map((oferta) => (
              <option key={oferta.slug} value={oferta.slug}>
                {oferta.title[locale]}
              </option>
            ))}
          </select>
        </PoleFormularza>
      </div>

      <PoleFormularza id="pole-wiadomosc" label={t("formMessage")} required>
        <textarea
          id="pole-wiadomosc"
          rows={5}
          className={POLE_KLASY}
          value={dane.message}
          onChange={ustaw("message")}
          required
        />
      </PoleFormularza>

      <button
        type="submit"
        disabled={wysylanie}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors duration-200 ease-apios hover:bg-accent-2 disabled:opacity-50"
      >
        <Send aria-hidden="true" size={16} />
        {wysylanie ? t("formSending") : t("formSend")}
      </button>

      {/* Uczciwa zapowiedź tego, co się stanie po kliknięciu — użytkownik nie
          powinien być zaskoczony otwarciem programu pocztowego. */}
      <p className="text-[12.5px] text-ink-3">
        {t("formNoteBefore")}{" "}
        <a
          href={`mailto:${SITE.email}`}
          className="text-accent underline underline-offset-2 hover:text-accent-2"
        >
          {SITE.email}
        </a>
      </p>
    </form>
  );
}

export interface ContactProps {
  locale: Locale;
}

/**
 * Strona kontaktu: dane firmy obok formularza.
 *
 * `locale` przychodzi z serwera — dzięki temu komponent nie potrzebuje
 * w przeglądarce biblioteki tłumaczeń.
 */
export function Contact({ locale }: ContactProps) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <DaneKontaktowe locale={locale} />
      <FormularzKontaktowy locale={locale} />
    </div>
  );
}
