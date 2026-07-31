# Dług techniczny — APIOS frontend

Zasady prowadzenia tego pliku: sekcja 31 `CLAUDE.md`. Identyfikatory są stałe —
wpisu nie usuwamy po spłacie, zmieniamy mu tylko stan.

| ID | Co | Dlaczego skrót | Wprowadzony | Spłata do | Koszt odsetek | Status |
|---|---|---|---|---|---|---|
| TD-002 | Dane firmy w [`content/site.ts`](../src/content/site.ts) są zastępcze (telefon, e-mail, adres, NIP, profile) | Prawdziwych danych nie znam, a wymyślanie ich łamie sekcję 20.5 | 2026-07-30 | gdy Szymon poda dane | Serwis jest na produkcji z nieprawdziwym numerem i adresem — realne ryzyko wizerunkowe | open |
| TD-003 | Formularz kontaktu przekazuje wiadomość programowi pocztowemu użytkownika zamiast wysyłać ją z serwera | Serwis nie ma warstwy serwerowej ani własnego nadawcy poczty; jedyne konta SMTP w sejfie należą do innej marki, więc nie wolno ich użyć w APIOS | 2026-07-31 | gdy Szymon wskaże skrzynkę nadawczą dla APIOS | Użytkownik bez skonfigurowanego programu pocztowego (częste na telefonie) musi przepisać adres ręcznie | open |
| TD-005 | `/realizacje` i `/blog` mają 98, `/oferta` i podstrony oferty 99 w pomiarze telefonu | Do 100 zabrakło ok. 1 s; źródłem nie są zdjęcia (102 kB), tylko skrypty ramy aplikacji (208 kB). Leniwe ładowanie zgody na ciasteczka przeniosło je do osobnej paczki, ale nie zmniejszyło sumy | 2026-07-31 | przy pracy nad wagą skryptów | Jeden–dwa punkty pomiaru; realny użytkownik widzi treść po 2,4 s zamiast 1,4 s | open |
| TD-006 | Token Cloudflare był wpisany wprost w `docker-compose.yml` na serwerze (usługa `apios-caddy`) | Zastany stan, nie moja zmiana | 2026-07-31 | 🔴 **pilne — do rotacji** | Token leżał jawnie w pliku na serwerze; usunięcie pliku go **nie unieważnia** | open |

## Spłacone

| ID | Co | Spłacony | Jak |
|---|---|---|---|
| TD-100 | `Contact` (133 linie) i `CookieConsent` (105) ponad limitem długości funkcji | 2026-07-31 | Stan wydzielony do haczyków `useFormularzKontaktowy` i `useZgodaCookie`, widok rozbity na komponenty |
| TD-101 | `Icon.tsx` wciągał do budowania komplet ikon przez `import * as Lucide` | 2026-07-31 | Jawny spis 44 ikon; spis jest zarazem listą tego, co wolno wpisać w polu `icon` |
| TD-102 | Projekt bez kontroli wersji — brak punktu powrotu | 2026-07-31 | `git init` w `frontend/`; sejf z hasłami leży w katalogu nadrzędnym i pozostaje poza repozytorium |
| TD-103 | Wygląd karty opisany osobno w pięciu plikach | 2026-07-31 | [`ui/Card.tsx`](../src/components/ui/Card.tsx) jako jedno źródło prawdy |
| TD-001 | Baner ciasteczek mówił tylko po polsku, także na `/en` | 2026-07-31 | Wszystkie teksty w słowniku `content/ui.ts`, `locale` przekazany z układu strony; pilnują tego dwa testy E2E |
| TD-004 | Martwa usługa `apios-caddy` w pliku compose na serwerze | 2026-07-31 | Plik zastąpiony wersją z samą usługą `apios`; kopia zapasowa w `docker-compose.yml.bak.pre-usuniecie-caddy-20260731` |
| TD-104 | Zdjęcia serwowane z `max-age=0` — przeglądarka pytała o każde przy każdym wejściu | 2026-07-31 | Reguła `/images/:path*` w `next.config.ts`, roczny czas życia jak dla czcionek |
