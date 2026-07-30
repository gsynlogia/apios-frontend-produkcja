"use client";

import { X, Cookie, Check } from "lucide-react";
import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { Link } from "@/i18n/navigation";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
};

const STORAGE_KEY = "cookiePreferences";
const CONSENT_DATE_KEY = "cookieConsentDate";
/** Zdarzenie własne — `storage` nie odpala się w karcie, która sama zapisała. */
const CHANGE_EVENT = "apios:zgoda-cookies";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readStored(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

/** Na serwerze nie ma pamięci przeglądarki — zgoda jest wtedy nieznana. */
function readOnServer(): string | null {
  return null;
}


interface CookieCategoryProps {
  title: string;
  description: string;
  enabled: boolean;
  /** Kategorie niezbędne są warunkiem działania serwisu i nie dają się wyłączyć. */
  locked?: boolean;
  onToggle?: () => void;
}

/**
 * Wiersz jednej kategorii ciasteczek: nazwa, opis i przełącznik.
 *
 * Powstał z trzech niemal identycznych bloków — różniły się wyłącznie treścią,
 * więc każda zmiana wyglądu wymagała poprawienia ich po kolei.
 */
function CookieCategory({ title, description, enabled, locked = false, onToggle }: CookieCategoryProps) {
  return (
    <div className="rounded-md border border-line p-4">
      <div className="mb-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg">{title}</h3>
          {locked ? (
            <span className="rounded-xs bg-fill px-3 py-1 text-sm text-ink-2">Zawsze aktywne</span>
          ) : null}
        </div>
        {locked ? (
          <span className="flex h-6 w-12 items-center justify-center rounded-xs bg-fill">
            <Check aria-hidden="true" size={16} className="text-ink-3" />
          </span>
        ) : (
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={title}
            onClick={onToggle}
            className={`relative h-6 w-12 cursor-pointer rounded-full transition-colors duration-200 ease-apios ${
              enabled ? "bg-accent" : "bg-fill"
            }`}
          >
            <span
              className={`absolute top-1 size-4 rounded-full bg-card transition-all duration-200 ease-apios ${
                enabled ? "right-1" : "left-1"
              }`}
            />
          </button>
        )}
      </div>
      <p className="text-sm text-ink-3">{description}</p>
    </div>
  );
}

interface CookieSettingsDialogProps {
  preferences: CookiePreferences;
  onToggle: (key: keyof CookiePreferences) => void;
  onSave: (prefs: CookiePreferences) => void;
  onAcceptAll: () => void;
  onAcceptNecessary: () => void;
  onClose: () => void;
}

/**
 * Okno szczegółowych ustawień prywatności.
 *
 * Wydzielone z głównego komponentu, bo to osobny widok o własnym układzie —
 * trzymanie go w jednej funkcji z paskiem zgody dawało komponent, którego
 * nie da się objąć wzrokiem.
 */
function CookieSettingsDialog({
  preferences,
  onToggle,
  onSave,
  onAcceptAll,
  onAcceptNecessary,
  onClose,
}: CookieSettingsDialogProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-page max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-line">
          <div className="flex items-center gap-3">
            <Cookie className="text-ink" size={28} />
            <h2 className="text-2xl">Ustawienia prywatności</h2>
          </div>
          <button
            onClick={() => onClose()}
            className="text-ink-3 hover:text-ink-2 cursor-pointer"
            aria-label="Zamknij"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-ink-3">
            Używamy plików cookie, aby zapewnić najlepsze doświadczenie na naszej stronie internetowej.
            Możesz zarządzać swoimi preferencjami dotyczącymi plików cookie poniżej.
          </p>

          <div className="space-y-4">
            <CookieCategory
              title="Niezbędne pliki cookie"
              description="Te pliki cookie są niezbędne do prawidłowego funkcjonowania strony i nie mogą być wyłączone. Obejmują one podstawowe funkcje bezpieczeństwa i dostępności."
              enabled
              locked
            />
            <CookieCategory
              title="Pliki cookie analityczne"
              description="Te pliki cookie pozwalają nam analizować sposób korzystania z naszej strony, aby mogliśmy mierzyć i poprawiać jej wydajność."
              enabled={preferences.analytics}
              onToggle={() => onToggle("analytics")}
            />
            <CookieCategory
              title="Pliki cookie marketingowe"
              description="Te pliki cookie są używane do wyświetlania reklam, które są dla Ciebie istotne. Pomagają nam też mierzyć skuteczność kampanii reklamowych."
              enabled={preferences.marketing}
              onToggle={() => onToggle("marketing")}
            />
            <CookieCategory
              title="Pliki cookie preferencji"
              description="Te pliki cookie umożliwiają stronie zapamiętanie wybranych przez Ciebie opcji (takich jak język lub region) i zapewniają ulepszone, bardziej osobiste funkcje."
              enabled={preferences.preferences}
              onToggle={() => onToggle("preferences")}
            />
          </div>

          {/* Additional Info */}
          <div className="bg-sunken p-4">
            <p className="text-sm text-ink-3">
              Więcej informacji o tym, jak przetwarzamy Twoje dane, znajdziesz w naszej{" "}
              <Link href="/polityka-prywatnosci" className="text-ink underline underline-offset-2 hover:opacity-80 cursor-pointer">
                Polityce Prywatności
              </Link>
              {" "}i{" "}
              <Link href="/polityka-prywatnosci" className="text-ink underline underline-offset-2 hover:opacity-80 cursor-pointer">
                Polityce Cookie
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-line">
          <button
            onClick={onAcceptNecessary}
            className="flex-1 px-6 py-3 border border-line text-ink-2 hover:bg-sunken transition-colors cursor-pointer"
          >
            Tylko niezbędne
          </button>
          <button
            onClick={() => onSave(preferences)}
            className="flex-1 px-6 py-3 bg-deep text-white hover:opacity-90 transition-colors cursor-pointer"
          >
            Zapisz ustawienia
          </button>
          <button
            onClick={onAcceptAll}
            className="flex-1 px-6 py-3 bg-deep text-white hover:opacity-90 transition-colors cursor-pointer"
          >
            Akceptuj wszystkie
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Stan zgody na ciasteczka: to, co zapisane, i to, co użytkownik właśnie klika.
 *
 * Wydzielony z komponentu, bo obsługa pamięci przeglądarki i reguły zgody nie
 * mają nic wspólnego z wyglądem paska — razem dawały jedną funkcję ponad
 * dopuszczalną długość, w której trudno było znaleźć którąkolwiek z dwóch rzeczy.
 */
function useZgodaCookie() {
  // Zapisana zgoda to stan spoza Reacta (pamięć przeglądarki), więc czytamy ją
  // przeznaczonym do tego mechanizmem, a nie efektem ustawiającym stan.
  // Efekt powodowałby dodatkowe przerysowanie po każdym wejściu na stronę.
  const storedRaw = useSyncExternalStore(subscribe, readStored, readOnServer);
  const stored = useMemo<CookiePreferences | null>(
    () => (storedRaw === null ? null : (JSON.parse(storedRaw) as CookiePreferences)),
    [storedRaw],
  );

  // Wybory poczynione w oknie ustawień, jeszcze niezapisane.
  const [draft, setDraft] = useState<CookiePreferences | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  const preferences = draft ?? stored ?? DEFAULT_PREFERENCES;
  const showBanner = stored === null;

  const savePreferences = useCallback((prefs: CookiePreferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    localStorage.setItem(CONSENT_DATE_KEY, new Date().toISOString());
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setDraft(null);
    setShowSettings(false);
  }, []);

  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
    };
    savePreferences(allAccepted);
  };

  const acceptNecessary = () => {
    savePreferences(DEFAULT_PREFERENCES);
  };

  const togglePreference = (key: keyof CookiePreferences) => {
    // Ciasteczka niezbędne są warunkiem działania serwisu — nie da się ich wyłączyć.
    if (key === "necessary") {
      return;
    }
    setDraft({ ...preferences, [key]: !preferences[key] });
  };

  const openSettings = () => {
    // Okno startuje od stanu zapisanego, żeby porzucone zmiany nie wracały.
    setDraft(null);
    setShowSettings(true);
  };

  const closeSettings = () => {
    setShowSettings(false);
  };

  return {
    preferences,
    showBanner,
    showSettings,
    savePreferences,
    acceptAll,
    acceptNecessary,
    togglePreference,
    openSettings,
    closeSettings,
  };
}

/** Dolny pasek ze zgodą — pierwszy ekran, gdy nie ma jeszcze żadnego wyboru. */
function PasekZgody({
  onAcceptAll,
  onAcceptNecessary,
  onOpenSettings,
}: {
  onAcceptAll: () => void;
  onAcceptNecessary: () => void;
  onOpenSettings: () => void;
}) {
  // Pasek jest celowo niski i oszczędny w tekście. Poprzednia wersja zajmowała
  // na telefonie tyle miejsca, że stawała się największym elementem ekranu —
  // a ponieważ pojawia się dopiero po uruchomieniu skryptu, psuła wynik
  // czasu wyświetlenia głównej treści (LCP 3,5 s zamiast poniżej sekundy).
  return (
    <div
      role="dialog"
      aria-label="Zgoda na pliki cookie"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card shadow-float"
    >
      <div className="mx-auto flex w-full max-w-[var(--apios-content)] flex-col gap-3 px-[var(--apios-gutter)] py-4 sm:flex-row sm:items-center sm:gap-6">
        <p className="flex-1 text-[13px] text-ink-2">
          Używamy plików cookie.{" "}
          <Link
            href="/polityka-prywatnosci"
            className="text-accent underline underline-offset-2 hover:text-accent-2"
          >
            Polityka prywatności
          </Link>
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onAcceptNecessary}
            className="cursor-pointer rounded-sm border border-line-2 px-4 py-2 text-[13px] text-ink-2 transition-colors duration-200 ease-apios hover:border-ink hover:text-ink"
          >
            Tylko niezbędne
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="cursor-pointer rounded-sm border border-line-2 px-4 py-2 text-[13px] text-ink-2 transition-colors duration-200 ease-apios hover:border-ink hover:text-ink"
          >
            Dostosuj
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="cursor-pointer rounded-sm bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors duration-200 ease-apios hover:bg-accent-2"
          >
            Akceptuj wszystkie
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieConsent() {
  const {
    preferences,
    showBanner,
    showSettings,
    savePreferences,
    acceptAll,
    acceptNecessary,
    togglePreference,
    openSettings,
    closeSettings,
  } = useZgodaCookie();

  if (!showBanner && !showSettings) {
    return (
      <button
        onClick={openSettings}
        className="fixed bottom-4 left-4 z-50 w-12 h-12 bg-deep hover:opacity-90 text-white flex items-center justify-center transition-colors cursor-pointer"
        aria-label="Zarządzaj ciasteczkami"
      >
        <Cookie size={24} />
      </button>
    );
  }

  if (showSettings) {
    return (
      <CookieSettingsDialog
        preferences={preferences}
        onToggle={togglePreference}
        onSave={savePreferences}
        onAcceptAll={acceptAll}
        onAcceptNecessary={acceptNecessary}
        onClose={closeSettings}
      />
    );
  }

  return (
    <PasekZgody
      onAcceptAll={acceptAll}
      onAcceptNecessary={acceptNecessary}
      onOpenSettings={openSettings}
    />
  );
}
