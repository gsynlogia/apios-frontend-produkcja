# Dług techniczny — APIOS frontend

Zasady prowadzenia tego pliku: sekcja 31 `CLAUDE.md`. Identyfikatory są stałe —
wpisu nie usuwamy po spłacie, zmieniamy mu tylko stan.

| ID | Co | Dlaczego skrót | Wprowadzony | Spłata do | Koszt odsetek | Status |
|---|---|---|---|---|---|---|
| TD-008 | Brak numeru telefonu, numeru NIP i adresów profili społecznościowych — pola są `null`, elementy nie renderują się | Szymon podał nazwę, adres i skrzynkę; reszty nie znamy, a wpisanie czegokolwiek dałoby nieprawdziwe dane rejestrowe | 2026-08-25 | gdy Szymon poda numery | Klient nie ma jak zadzwonić; dokumenty prawne podają nazwę bez numeru NIP | open |
| TD-003 | Formularz kontaktu przekazuje wiadomość programowi pocztowemu użytkownika zamiast wysyłać ją z serwera | Serwis nie ma warstwy serwerowej ani własnego nadawcy poczty; jedyne konta SMTP w sejfie należą do innej marki, więc nie wolno ich użyć w APIOS | 2026-07-31 | gdy Szymon wskaże skrzynkę nadawczą dla APIOS | Użytkownik bez skonfigurowanego programu pocztowego (częste na telefonie) musi przepisać adres ręcznie | open |
| TD-005 | `/realizacje` i `/blog` mają 98, `/oferta` i podstrony oferty 99 w pomiarze telefonu | Do 100 zabrakło ok. 1 s; źródłem nie są zdjęcia (102 kB), tylko skrypty ramy aplikacji (208 kB). Leniwe ładowanie zgody na ciasteczka przeniosło je do osobnej paczki, ale nie zmniejszyło sumy | 2026-07-31 | przy pracy nad wagą skryptów | Jeden–dwa punkty pomiaru; realny użytkownik widzi treść po 2,4 s zamiast 1,4 s | open |
| TD-007 | `MetricPanelView` i dane w `content/panels.ts` nie są już nigdzie używane — panel zniknął z sekcji otwierającej 2026-07-31 | Usunięcie wymaga cyklu z sekcji 5 (oznaczenie, kwarantanna, testy), a zmiana wyglądu była pilna. Model `domain/metrics` ma własne testy i zostaje niezależnie od widoku | 2026-07-31 | przy najbliższym sprzątaniu | Martwy kod w drzewie: widok, dane siedmiu paneli w dwóch językach | open |
| TD-006 | Token Cloudflare był zdublowany w `docker-compose.yml` na serwerze (usunięta usługa `apios-caddy`) | Zastany stan, nie moja zmiana | 2026-07-31 | bez terminu — patrz ocena niżej | Kopia sekretu w drugim miejscu to jedno miejsce więcej do przeoczenia przy rotacji | closed |

## Spłacone

| ID | Co | Spłacony | Jak |
|---|---|---|---|
| TD-100 | `Contact` (133 linie) i `CookieConsent` (105) ponad limitem długości funkcji | 2026-07-31 | Stan wydzielony do haczyków `useFormularzKontaktowy` i `useZgodaCookie`, widok rozbity na komponenty |
| TD-101 | `Icon.tsx` wciągał do budowania komplet ikon przez `import * as Lucide` | 2026-07-31 | Jawny spis 44 ikon; spis jest zarazem listą tego, co wolno wpisać w polu `icon` |
| TD-102 | Projekt bez kontroli wersji — brak punktu powrotu | 2026-07-31 | `git init` w `frontend/`; sejf z hasłami leży w katalogu nadrzędnym i pozostaje poza repozytorium |
| TD-103 | Wygląd karty opisany osobno w pięciu plikach | 2026-07-31 | [`ui/Card.tsx`](../src/components/ui/Card.tsx) jako jedno źródło prawdy |
| TD-001 | Baner ciasteczek mówił tylko po polsku, także na `/en` | 2026-07-31 | Wszystkie teksty w słowniku `content/ui.ts`, `locale` przekazany z układu strony; pilnują tego dwa testy E2E |
| TD-004 | Martwa usługa `apios-caddy` w pliku compose na serwerze | 2026-07-31 | Plik zastąpiony wersją z samą usługą `apios`; kopia zapasowa w `docker-compose.yml.bak.pre-usuniecie-caddy-20260731` |
| TD-002 | Dane firmy były zastępcze (Warszawa, ul. Przykładowa, numer 600 000 000, NIP 000-000-00-00) | 2026-08-25 | Wpisane prawdziwe: **APIOS sp. z o.o., ul. Kartuska 422A, 80-125 Gdańsk, bok@apios.pl**. Pola, których nie znamy, ustawione na `null` i pomijane przy renderowaniu; pilnują tego trzy testy E2E |
| TD-105 | Wszystkie strony miały w tytule zdublowane „| APIOS" | 2026-08-25 | Szablon w `src/app/layout.tsx` dokleja przyrostek do każdego tytułu, więc wpisany dodatkowo w treści dawał go dwa razy — usunięty z czternastu plików |
| TD-106 | Na stronach ofert widniały ceny, choć serwis nie przyjmuje zamówień | 2026-08-25 | Pole cenowe usunięte z typu `OfferPackage` i z ośmiu plików treści. Pakiet pokazuje zakres i prowadzi do zapytania mailowego z gotowym tematem; pilnuje tego dziesięć testów E2E |
| TD-104 | Zdjęcia serwowane z `max-age=0` — przeglądarka pytała o każde przy każdym wejściu | 2026-07-31 | Reguła `/images/:path*` w `next.config.ts`, roczny czas życia jak dla czcionek |


## TD-006 — ustalenia po sprawdzeniu (2026-07-31)

Wpis powstał, gdy zobaczyłam token Cloudflare wpisany wprost w pliku compose na
serwerze, i **oznaczyłam go jako pilny do rotacji. To była ocena przedwczesna** —
sprawdzenie pokazało łagodniejszy obraz.

**Gdzie tokenu NIE ma** (sprawdzone `grep`):

- katalog projektu `/Users/szymon/projects/apios/` — zero wystąpień,
- repozytorium `frontend/` wraz z całą historią (`git log -p --all`) — zero,
- kod APIOS na serwerze `/home/ubuntu/apios-frontend/` — zero.

**Gdzie token żyje naprawdę i legalnie:**

- `/home/ubuntu/npm/letsencrypt/credentials/credentials-1` — uprawnienia `600`,
  właściciel `root`, czyli przechowywany poprawnie,
- `/home/ubuntu/npm/data/database.sqlite` — baza nginx-proxy-managera.

Korzysta z niego kontener **`npm-ovh`** do wystawiania certyfikatów Let's Encrypt
metodą DNS-01. Wpis w pliku compose był więc **kopią** czegoś, co i tak na tej
maszynie mieszka.

**Wniosek:** sekret nigdy nie opuścił serwera — nie ma go w żadnym repozytorium
ani w niczym, co poszło na zewnątrz. Rotacja **nie jest pilna**, a ma realny koszt:
zerwie odnawianie certyfikatów dla wszystkich domen obsługiwanych przez NPM,
dopóki nowy token nie trafi także tam. Decyzja o rotacji należy do Szymona.

**Co zrobiłam:** usunęłam zbędną kopię z pliku compose (przy okazji kasowania
martwej usługi) oraz wymazałam token z **własnej kopii zapasowej**
`docker-compose.yml.bak.pre-usuniecie-caddy-20260731`, którą sama założyła —
zostawienie go tam byłoby dołożeniem czwartego miejsca do pilnowania.
