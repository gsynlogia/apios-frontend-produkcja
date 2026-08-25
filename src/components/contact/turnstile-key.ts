/**
 * Klucz publiczny widgetu Cloudflare Turnstile.
 *
 * To NIE jest sekret: klucz stoi w kodzie strony i każdy odwiedzający go widzi.
 * Sekretem jest druga połowa pary (`TURNSTILE_SECRET_KEY`), którą zna wyłącznie
 * serwer i bez której potwierdzenie u Cloudflare nie przejdzie.
 *
 * Trzymany w kodzie, a nie w zmiennej `NEXT_PUBLIC_*`, ponieważ strony serwisu
 * budują się statycznie — zmienna musiałaby być obecna w czasie budowania
 * obrazu, a to wymagałoby argumentów budowania, których wdrożenie APIOS
 * świadomie nie używa.
 *
 * Widget: „APIOS formularze”, domeny apios.pl, www.apios.pl, apios.synlogia.dev,
 * localhost. Pusty napis wyłącza ochronę (serwer odrzuci wtedy każde zgłoszenie).
 */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAEcJ5Qd-8guXlVfm";
