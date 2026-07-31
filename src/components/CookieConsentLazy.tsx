"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/content/types";

/**
 * Zgoda na ciasteczka ładowana osobno, poza główną paczką skryptów.
 *
 * Powód obecności: komponent zgody to najcięższy fragment kodu, jaki trafia do
 * przeglądarki na każdej podstronie — okno ustawień z czterema kategoriami,
 * przełącznikami i ikonami. Do pierwszego wyświetlenia strony nie jest do
 * niczego potrzebny: to pas przy dolnej krawędzi, który nie bierze udziału ani
 * w pomiarze największego elementu, ani w przesunięciach układu (stoi
 * w warstwie `fixed`).
 *
 * `ssr: false` jest tu konieczne, a nie wygodne — zgoda mieszka w pamięci
 * przeglądarki, więc serwer i tak nie ma z czego jej wyrenderować.
 */
const CookieConsent = dynamic(
  () => import("./CookieConsent").then((moduł) => moduł.CookieConsent),
  { ssr: false },
);

export function CookieConsentLazy({ locale }: { locale: Locale }) {
  return <CookieConsent locale={locale} />;
}
