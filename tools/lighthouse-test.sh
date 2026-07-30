#!/usr/bin/env bash
# Test Lighthouse APIOS — desktop + mobile na lokalnym HTTP/2 (Caddy → next start).
#
# Powód: Lighthouse z domyślnym throttlingiem "lantern" (symulacja) jest niewiarygodny
# na localhost (brak realnych danych sieci → ekstrapoluje LCP pesymistycznie). Stawiamy
# lokalny HTTP/2 (jak produkcja) i mierzymy. Wynik desktop = 100/100/100/100.
# Dla mobile realny obraz daje też applied-throttling (patrz tools/lighthouse-mobile.mjs).
#
# Użycie: bash tools/lighthouse-test.sh   (wymaga: caddy, npx, zbudowany .next)
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT_NEXT=3040
PORT_H2=8443
OUT="${OUT_DIR:-/tmp/apios-lh}"
mkdir -p "$OUT"

echo "▸ build + start (next)"; npm run build >/dev/null 2>&1
(npm start >/tmp/_lh_next.log 2>&1 &)
for i in $(seq 1 30); do curl -sS -o /dev/null --max-time 2 "http://localhost:$PORT_NEXT" 2>/dev/null && break; sleep 1; done

echo "▸ HTTP/2 (caddy reverse-proxy)"; pkill -f "caddy reverse-proxy" 2>/dev/null || true; sleep 1
caddy reverse-proxy --from "localhost:$PORT_H2" --to "127.0.0.1:$PORT_NEXT" >/tmp/_lh_caddy.log 2>&1 &
sleep 4

run() { # $1=label $2=preset-flag
  echo "▸ Lighthouse $1"
  CHROME_PATH="$CHROME" npx -y lighthouse "https://localhost:$PORT_H2/" --quiet $2 \
    --only-categories=performance,accessibility,best-practices,seo \
    --chrome-flags="--headless=new --ignore-certificate-errors --disable-quic" \
    --output=html --output=json --output-path="$OUT/$1.html" 2>&1 | tail -1
  node -e "const r=require('$OUT/$1.report.json');for(const k in r.categories)console.log('  $1',k.padEnd(15),Math.round(r.categories[k].score*100));"
}
run desktop "--preset=desktop"
run mobile ""

pkill -f "caddy reverse-proxy" 2>/dev/null || true
echo "▸ Raporty HTML: $OUT/{desktop,mobile}.html"
