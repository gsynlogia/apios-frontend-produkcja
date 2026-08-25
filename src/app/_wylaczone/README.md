# Strony wyłączone z serwisu

Katalog zaczyna się od podkreślnika, więc Next.js **nie traktuje go jako trasy** —
nic z tego, co tu leży, nie jest budowane ani dostępne pod żadnym adresem.

## `realizacje/`

Wyłączona 2026-08-25 na polecenie Szymona. Zakładka „Realizacje" zniknęła z menu,
ze stopki i z mapy strony; jej miejsce zajęły obszary oferty (rozwiązania webowe,
agenci AI, cyberochrona, e-konsultacja).

Kod i treść (`src/content/realizacje.ts`) zostają nietknięte — powód: opisy wdrożeń
to gotowy materiał, który przyda się, gdy pojawią się prawdziwe realizacje klientów.
Dziś są przykładowe.

**Przywrócenie:** przenieś katalog z powrotem do `src/app/[locale]/(main)/`,
dopisz `/realizacje` w `src/app/sitemap.ts` i dodaj pozycję do `MAIN_NAV`
w `src/content/site.ts`.

## `blog/`

Wyłączony 2026-08-25 na polecenie Szymona, razem z przeniesieniem „O nas"
do stopki. Zakładka zniknęła z menu i z mapy strony, adres `/blog` zwraca 404.

Treść wpisów (`src/content/blog.ts`) zostaje — to gotowy materiał na moment,
w którym blog ruszy naprawdę. Dziś wpisy są przykładowe.

**Przywrócenie:** przenieś katalog do `src/app/[locale]/(main)/`, dopisz `/blog`
oraz `POSTS` w `src/app/sitemap.ts` i dodaj pozycję do `MAIN_NAV`.
