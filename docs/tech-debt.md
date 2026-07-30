# Dług techniczny — APIOS frontend

Zasady prowadzenia tego pliku: sekcja 31 `CLAUDE.md`. Identyfikatory są stałe —
wpisu nie usuwamy po spłacie, zmieniamy mu tylko stan.

| ID | Co | Dlaczego skrót | Wprowadzony | Spłata do | Koszt odsetek | Status |
|---|---|---|---|---|---|---|
| TD-001 | Baner ciasteczek ma teksty wpisane po polsku wprost w [`CookieConsent.tsx`](../src/components/CookieConsent.tsx) | Komponent stoi w układzie strony i nie dostaje `locale`; doprowadzenie go wymaga zmiany w warstwie układu, a zadanie dotyczyło wyglądu | 2026-07-31 | przy najbliższej pracy nad układem strony | Odwiedzający `/en` widzi polski baner — jedyne miejsce w serwisie bez tłumaczenia; łamie sekcję 29.3 | open |
| TD-002 | Dane firmy w [`content/site.ts`](../src/content/site.ts) są zastępcze (telefon, e-mail, adres, NIP, profile) | Prawdziwych danych nie znam, a wymyślanie ich łamie sekcję 20.5 | 2026-07-30 | gdy Szymon poda dane | Serwis jest na produkcji z nieprawdziwym numerem i adresem — realne ryzyko wizerunkowe | open |
| TD-003 | Formularz kontaktu nie wysyła wiadomości — pokazuje potwierdzenie i czyści pola | Serwis nie ma warstwy serwerowej; wybór nadawcy to decyzja Szymona | 2026-07-30 | gdy zapadnie decyzja o nadawcy | Każde zgłoszenie z formularza przepada, a użytkownik dostaje komunikat, że wysłano | open |
| TD-004 | Martwa usługa `apios-caddy` w `/home/ubuntu/apios-deploy/docker-compose.yml` na serwerze | Plik leży poza katalogiem projektu — usunięcie wymaga wprost wydanego polecenia (sekcja 1.1.1) | 2026-07-30 | przy najbliższej pracy na serwerze | Podniesiona wpada w pętlę restartów (porty 80/443 trzyma nginx) i zaśmieca dziennik | open |
| TD-005 | `/oferta`, `/realizacje` i `/blog` mają 98 zamiast 100 w pomiarze telefonu | Do 100 zabrakło ok. 1 s; źródłem nie są zdjęcia (102 kB), tylko skrypty ramy aplikacji (206 kB) | 2026-07-31 | przy pracy nad wagą skryptów | Dwa punkty pomiaru; realny użytkownik widzi treść po 2,4 s zamiast 1,4 s | open |

## Spłacone

| ID | Co | Spłacony | Jak |
|---|---|---|---|
| TD-100 | `Contact` (133 linie) i `CookieConsent` (105) ponad limitem długości funkcji | 2026-07-31 | Stan wydzielony do haczyków `useFormularzKontaktowy` i `useZgodaCookie`, widok rozbity na komponenty |
| TD-101 | `Icon.tsx` wciągał do budowania komplet ikon przez `import * as Lucide` | 2026-07-31 | Jawny spis 44 ikon; spis jest zarazem listą tego, co wolno wpisać w polu `icon` |
| TD-102 | Projekt bez kontroli wersji — brak punktu powrotu | 2026-07-31 | `git init` w `frontend/`; sejf z hasłami leży w katalogu nadrzędnym i pozostaje poza repozytorium |
| TD-103 | Wygląd karty opisany osobno w pięciu plikach | 2026-07-31 | [`ui/Card.tsx`](../src/components/ui/Card.tsx) jako jedno źródło prawdy |
