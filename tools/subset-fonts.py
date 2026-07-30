#!/usr/bin/env python3
"""Ogranicza pobrane czcionki do znaków, których serwis faktycznie używa.

Powód istnienia: pliki z Google Fonts zawierają komplet znaków alfabetu
łacińskiego — kilkaset liter, w tym alfabety, których APIOS nigdy nie wypisze
(czeski, turecki, islandzki, esperanto). Serwis jest polsko-angielski, więc
realnie potrzebuje około 250 znaków. Obcięcie reszty zmniejsza pliki mniej
więcej trzykrotnie, a że czcionka nagłówkowa maluje największy element ekranu,
przekłada się to wprost na czas wyświetlenia treści na łączu komórkowym.

Wymaga bibliotek `fonttools` i `brotli`. Jednorazowe przygotowanie:
    python3 -m venv .venv-fonts && .venv-fonts/bin/pip install fonttools brotli

Uruchomienie (z katalogu `frontend`, po `tools/fetch-fonts.py`):
    .venv-fonts/bin/python tools/subset-fonts.py

Skrypt nadpisuje pliki w `public/fonts/` w miejscu, więc ponowne pobranie
czcionek wymaga ponownego uruchomienia tego skryptu.
"""
from __future__ import annotations

import pathlib
import sys

from fontTools.subset import Subsetter, Options
from fontTools.ttLib import TTFont

FONTS_DIR = pathlib.Path(__file__).resolve().parent.parent / "public" / "fonts"

# Podstawa łacińska + cyfry + interpunkcja ASCII.
ASCII_PRINTABLE = "".join(chr(code) for code in range(0x20, 0x7F))

# Polskie znaki diakrytyczne w obu wielkościach.
POLISH = "ąćęłńóśźżĄĆĘŁŃÓŚŹŻ"

# Znaki typograficzne używane w treści i w interfejsie: myślniki, cudzysłowy
# polskie i angielskie, wielokropek, kropka środkowa, znaki walut i strzałki.
TYPOGRAPHY = "–—‒―‑‐„”“”‘’«»…·•©®™°±×÷≥≤≠→←↑↓€£$¢§¶†‡′″‰"

# Kilka znaków spoza polskiego, które i tak trafiają się w treści technicznej
# (nazwy narzędzi, cytaty) — taniej je zostawić niż tłumaczyć brakujący glif.
EXTRA = "äöüßéèêëàáâçñíìîïúùûõãÄÖÜÉÈÊËÀÁÂÇÑÍÌÎÏÚÙÛÕÃ"

CHARS = ASCII_PRINTABLE + POLISH + TYPOGRAPHY + EXTRA


def subset_file(path: pathlib.Path) -> tuple[int, int]:
    """Obcina jeden plik czcionki. Zwraca rozmiar przed i po."""
    before = path.stat().st_size

    options = Options()
    options.flavor = "woff2"
    # Zachowujemy osie zmienności — z nich bierze się cały zakres grubości.
    options.retain_gids = False
    options.desubroutinize = False
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.notdef_outline = True

    font = TTFont(str(path))
    subsetter = Subsetter(options=options)
    subsetter.populate(text=CHARS)
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(str(path))
    font.close()

    return before, path.stat().st_size


def main() -> int:
    files = sorted(FONTS_DIR.glob("*.woff2"))
    if not files:
        print(f"Brak plików .woff2 w {FONTS_DIR}", file=sys.stderr)
        return 1

    total_before = total_after = 0
    for path in files:
        before, after = subset_file(path)
        total_before += before
        total_after += after
        print(f"{path.name:34} {before / 1024:6.1f} kB → {after / 1024:5.1f} kB")

    print(
        f"\nRazem {total_before / 1024:.1f} kB → {total_after / 1024:.1f} kB "
        f"(mniej o {100 - total_after * 100 / total_before:.0f} %)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
