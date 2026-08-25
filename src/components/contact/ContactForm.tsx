"use client";

import { Loader2, Send, ShieldCheck } from "lucide-react";
import { useId } from "react";
import type { Locale } from "@/content/types";
import { UI, type UiKey } from "@/content/ui";
import { cn } from "@/lib/utils";
import { FormField } from "./FormField";
import { TURNSTILE_SITE_KEY } from "./turnstile-key";
import { TurnstileWidget } from "./TurnstileWidget";
import { type PoleFormularza, type PowodBledu, useContactForm } from "./useContactForm";

/**
 * Formularz kontaktowy — jedyna droga wysłania zapytania z serwisu.
 *
 * Powód obecności: odnośnik `mailto:` działa tylko u ludzi z ustawionym
 * programem pocztowym; reszta klikała i nie działo się nic. Formularz przyjmuje
 * zapytanie u nas i wysyła je pocztą przez trasę `/api/kontakt`.
 *
 * Zabezpieczenie: Cloudflare Turnstile (znacznik potwierdzany po stronie
 * serwera), pole-pułapka ukryte przed człowiekiem i limit zgłoszeń z adresu.
 */

/** Komunikat błędu dla każdego pola — klucze zgodne z odpowiedzią trasy. */
const KOMUNIKAT_POLA: Record<PoleFormularza, UiKey> = {
  imie: "formFieldName",
  email: "formFieldEmail",
  telefon: "formFieldPhone",
  temat: "formFieldSubject",
  wiadomosc: "formFieldMessage",
  zgoda: "formFieldConsent",
};

const KOMUNIKAT_OGOLNY: Record<PowodBledu, UiKey> = {
  weryfikacja: "formErrorRobot",
  limit: "formErrorLimit",
  walidacja: "formErrorValidation",
  format: "formErrorServer",
  serwer: "formErrorServer",
};

export interface ContactFormProps {
  locale: Locale;
  /** Temat ustalony z góry — na podstronie usługi wiadomo, czego dotyczy pytanie. */
  temat?: string;
}

export function ContactForm({ locale, temat }: ContactFormProps) {
  const prefiks = useId();
  const formularz = useContactForm(temat);

  const pole = (nazwa: string) => `${prefiks}-${nazwa}`;
  const blad = (nazwa: PoleFormularza) =>
    formularz.bledy.includes(nazwa) ? UI[KOMUNIKAT_POLA[nazwa]][locale] : undefined;

  if (formularz.stan === "wyslany") {
    return <Podziekowanie locale={locale} onWroc={formularz.zacznijOdNowa} />;
  }

  const wysylanie = formularz.stan === "wysylanie";

  return (
    <form onSubmit={formularz.wyslij} noValidate className="space-y-5">
      {temat === undefined ? null : (
        <p className="rounded-md bg-tint px-4 py-3 text-[14px] text-ink-2">
          <span className="font-medium text-ink">{UI.formSubjectFixed[locale]}:</span> {temat}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Pole id={pole("imie")} nazwa="imie" label={UI.formName[locale]} error={blad("imie")}
          autoComplete="name" placeholder={UI.formNamePlaceholder[locale]} wymagane />
        <Pole id={pole("email")} nazwa="email" label={UI.formEmail[locale]} error={blad("email")}
          typ="email" autoComplete="email" placeholder="jan@firma.pl" wymagane />
      </div>

      <div className={cn("grid gap-5", temat === undefined && "sm:grid-cols-2")}>
        <Pole id={pole("telefon")} nazwa="telefon" label={UI.formPhone[locale]} error={blad("telefon")}
          typ="tel" autoComplete="tel" placeholder="+48 600 000 000" hint={UI.formOptional[locale]} />
        {temat === undefined ? (
          <Pole id={pole("temat")} nazwa="temat" label={UI.formSubject[locale]} error={blad("temat")}
            placeholder={UI.formSubjectPlaceholder[locale]} wymagane />
        ) : null}
      </div>

      <FormField id={pole("wiadomosc")} label={UI.formMessage[locale]} error={blad("wiadomosc")}>
        {(klasa, opis) => (
          <textarea id={pole("wiadomosc")} name="wiadomosc" rows={6} required
            placeholder={UI.formMessagePlaceholder[locale]} aria-describedby={opis}
            className={cn(klasa, "resize-y")} />
        )}
      </FormField>

      <Pulapka id={pole("firma")} />
      <Zgoda locale={locale} error={blad("zgoda")} />

      <TurnstileWidget siteKey={TURNSTILE_SITE_KEY} language={locale} onZnacznik={formularz.ustawZnacznik} />

      {formularz.powod === null ? null : (
        <p role="alert" className="rounded-md border border-danger/30 bg-danger/5 px-4 py-3 text-[14px] text-danger">
          {UI[KOMUNIKAT_OGOLNY[formularz.powod]][locale]}
        </p>
      )}

      <Stopka locale={locale} wysylanie={wysylanie} />
    </form>
  );
}

interface PoleProps {
  id: string;
  nazwa: string;
  label: string;
  error?: string;
  hint?: string;
  typ?: string;
  autoComplete?: string;
  placeholder?: string;
  wymagane?: boolean;
}

/** Pole jednowierszowe — skraca powtarzalny zapis pięciu prawie identycznych pól. */
function Pole({ id, nazwa, label, error, hint, typ, autoComplete, placeholder, wymagane }: PoleProps) {
  return (
    <FormField id={id} label={label} error={error} hint={hint}>
      {(klasa, opis) => (
        <input id={id} name={nazwa} type={typ} autoComplete={autoComplete} required={wymagane}
          placeholder={placeholder} aria-describedby={opis} className={klasa} />
      )}
    </FormField>
  );
}

/**
 * Pole-pułapka: ukryte przed człowiekiem i przed czytnikiem ekranu, ale widoczne
 * dla automatu, który wypełnia wszystkie pola formularza. Wypełnione = odrzucamy.
 */
function Pulapka({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label htmlFor={id}>Nazwa firmy</label>
      <input id={id} name="firma" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

function Zgoda({ locale, error }: { locale: Locale; error?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink-2">
      <input type="checkbox" name="zgoda" required
        className="mt-0.5 size-[18px] shrink-0 cursor-pointer accent-[var(--apios-accent)]" />
      <span>
        {UI.formConsent[locale]}
        {error === undefined ? null : <span className="mt-1 block text-danger">{error}</span>}
      </span>
    </label>
  );
}

function Stopka({ locale, wysylanie }: { locale: Locale; wysylanie: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button type="submit" disabled={wysylanie}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-[15px] font-medium text-white shadow-card transition-colors duration-200 ease-apios hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-60">
        {wysylanie ? (
          <Loader2 aria-hidden="true" size={16} className="animate-spin motion-reduce:animate-none" />
        ) : (
          <Send aria-hidden="true" size={16} />
        )}
        {wysylanie ? UI.formSending[locale] : UI.formSubmit[locale]}
      </button>

      <p className="flex items-center gap-1.5 text-[12.5px] text-ink-3">
        <ShieldCheck aria-hidden="true" size={14} className="shrink-0" />
        {UI.formProtected[locale]}
      </p>
    </div>
  );
}

/** Ekran po wysłaniu — potwierdzenie zamiast pustego formularza. */
function Podziekowanie({ locale, onWroc }: { locale: Locale; onWroc: () => void }) {
  return (
    <div role="status" className="rounded-lg border border-line bg-tint p-8 text-center">
      <p className="font-display text-[20px] font-semibold text-ink">{UI.formSuccessTitle[locale]}</p>
      <p className="mx-auto mt-3 max-w-[46ch] text-[15px] text-ink-2">{UI.formSuccess[locale]}</p>
      <button type="button" onClick={onWroc}
        className="mt-6 text-[14px] font-medium text-accent underline underline-offset-4 hover:text-accent-2">
        {UI.formAgain[locale]}
      </button>
    </div>
  );
}
