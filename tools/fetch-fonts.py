#!/usr/bin/env python3
"""Pobiera czcionki serwisu z Google Fonts i zapisuje je lokalnie (self-host).

Powód istnienia: strona nie może odpytywać zewnętrznego hosta w ścieżce
renderowania — zewnętrzny arkusz blokuje pierwsze malowanie (Lighthouse),
a zapytanie do Google przekazuje adres IP użytkownika stronie trzeciej (RODO).

Pobierane są WYŁĄCZNIE podzbiory `latin` i `latin-ext`. `latin-ext` jest
niezbędny — mieszkają w nim polskie znaki (ą, ć, ę, ł, ń, ś, ź, ż).
Cyrylica, greka i wietnamski są pomijane: to około 60 % masy plików,
której serwis nigdy nie użyje.

Uruchomienie (z katalogu `frontend`):
    python3 tools/fetch-fonts.py

Wynik: pliki `.woff2` w `public/fonts/` oraz wypisane na ekran deklaracje
`@font-face` do wklejenia w `src/app/globals.css`, jeśli zmieni się zestaw
czcionek lub zakres wag.
"""
from __future__ import annotations

import pathlib
import re
import sys
import urllib.request

# Rodziny i zakresy wag używane przez system wizualny.
# Instrument Sans — nagłówki i tekst, JetBrains Mono — liczby i etykiety.
FAMILIES = "family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400..500"
API = f"https://fonts.googleapis.com/css2?{FAMILIES}&display=swap"

# Bez nagłówka nowoczesnej przeglądarki Google odda format woff (starszy, cięższy).
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"
)

# Rozpoznanie podzbioru po początku zakresu znaków (Google nie nazywa ich w CSS).
SUBSET_PREFIX = {"U+0000-00FF": "latin", "U+0100-02BA": "latin-ext"}

SLUG = {
    "Instrument Sans": "instrument-sans",
    "JetBrains Mono": "jetbrains-mono",
}

OUT_DIR = pathlib.Path(__file__).resolve().parent.parent / "public" / "fonts"


def fetch_css() -> str:
    request = urllib.request.Request(API, headers={"User-Agent": UA})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8")


def parse_faces(css: str) -> list[dict[str, str]]:
    """Wyciąga z arkusza Google tylko te bloki @font-face, których używamy."""
    faces: list[dict[str, str]] = []
    for block in re.findall(r"@font-face\s*\{(.*?)\}", css, re.S):
        family = re.search(r"font-family:\s*'([^']+)'", block)
        url = re.search(r"url\((https://[^)]+)\)", block)
        unicode_range = re.search(r"unicode-range:\s*([^;]+);", block)
        if not (family and url and unicode_range):
            continue
        ranges = unicode_range.group(1).strip()
        subset = SUBSET_PREFIX.get(ranges.split(",")[0].strip())
        if subset is None:
            continue
        weight = re.search(r"font-weight:\s*([^;]+);", block)
        faces.append(
            {
                "family": family.group(1),
                "url": url.group(1),
                "ranges": ranges,
                "subset": subset,
                "weight": weight.group(1).strip() if weight else "400",
            }
        )
    return faces


def render_font_face(face: dict[str, str], file_name: str) -> str:
    return (
        "@font-face {\n"
        f"  font-family: '{face['family']}';\n"
        "  font-style: normal;\n"
        f"  font-weight: {face['weight']};\n"
        "  font-display: swap;\n"
        f"  src: url('/fonts/{file_name}') format('woff2');\n"
        f"  unicode-range: {face['ranges']};\n"
        "}"
    )


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    faces = parse_faces(fetch_css())
    if not faces:
        print("Nie znaleziono żadnego podzbioru latin/latin-ext — sprawdź API.", file=sys.stderr)
        return 1

    declarations: list[str] = []
    for face in faces:
        file_name = f"{SLUG[face['family']]}-{face['subset']}.woff2"
        urllib.request.urlretrieve(face["url"], OUT_DIR / file_name)
        size_kb = (OUT_DIR / file_name).stat().st_size / 1024
        print(f"{file_name:34} {size_kb:6.1f} kB")
        declarations.append(render_font_face(face, file_name))

    print("\n--- deklaracje do globals.css ---\n")
    print("\n".join(declarations))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
