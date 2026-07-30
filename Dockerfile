# syntax=docker/dockerfile:1.7
#
# APIOS — frontend Next.js 16 (strona firmowa)
#
# Strategia multi-stage:
#   builder  — instalacja zaleznosci + `next build`
#   runner   — minimalny obraz produkcyjny z `next start` na porcie 3040
#
# Wewnetrzny port 3040 (`next start -p 3040`), publikowany na hoscie (np. 80).

# ---------- Build stage ----------
FROM node:24-slim AS builder
WORKDIR /app

# Uwaga: obraz nie przyjmuje juz zadnych zmiennych NEXT_PUBLIC_*. Czcionki sa
# self-hostowane i zapisane wprost w globals.css (przelacznik przez ENV zostal
# usuniety razem z wyborem kroju), wiec build nie zalezy od build-argow.

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

RUN npm run build

# ---------- Runtime stage ----------
FROM node:24-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3040
ENV HOSTNAME=0.0.0.0

# Produkcyjne zaleznosci + typescript w `dependencies` (sekcja 14 vuln gate fix wariant 3).
# Bez tego Next.js 16.x auto-instaluje typescript w runtime z `next.config.ts`
# (1 critical + 5 high CVE pokazuje sie przy kazdym restarcie). Sequence:
# 1) usun TS z devDeps w obrazie (zeby `--omit=dev` nie nadpisal),
# 2) dodaj TS do deps w obrazie,
# 3) `npm install --omit=dev` instaluje wszystkie deps wlacznie z TS.
# Host package.json niezmieniony. Nie rusza user code (sekcja 1.3).
COPY package.json package-lock.json ./
RUN npm pkg delete devDependencies.typescript \
    && npm pkg delete scripts.prepare \
    && npm pkg set dependencies.typescript="^5" \
    && npm install --omit=dev --no-audit --no-fund \
    && npm cache clean --force

# Artefakty buildu
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/next.config.ts ./next.config.ts
# APIOS nie ma BFF routes ani src/data (backend usuniety) — kopiujemy tylko
# artefakty Next.js. next-intl request config czyta sie z .next.

EXPOSE 3040
CMD ["npm", "run", "start"]
