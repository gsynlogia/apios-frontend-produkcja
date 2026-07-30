import type { MetricPanelInput } from "@/domain/metrics";

/**
 * Panele metryk pokazywane obok tekstu w sekcji otwierającej — po jednym
 * na obszar oferty. Klucz to slug oferty, dzięki czemu panel i oferta nie
 * mogą się rozjechać przy zmianie kolejności.
 *
 * Liczby są poglądowe (materiał prezentacyjny), nie są wynikami konkretnego
 * klienta — dlatego opisują zakres prac i możliwości, a nie „osiągnięcia".
 */
export const OFFER_PANELS: Record<string, MetricPanelInput> = {
  seo: {
    title: { pl: "SEO — zakres prac", en: "SEO — scope of work" },
    rows: [
      { label: { pl: "Audyt techniczny", en: "Technical audit" }, value: "100%" },
      { label: { pl: "Content i on-site", en: "Content and on-site" }, value: "92%" },
      { label: { pl: "Link building", en: "Link building" }, value: "78%" },
    ],
    note: {
      pl: "Raport: pozycje / ruch / konwersje / ROI",
      en: "Report: rankings / traffic / conversions / ROI",
    },
  },
  "strony-internetowe": {
    title: { pl: "Lighthouse — wyniki", en: "Lighthouse — scores" },
    rows: [
      { label: { pl: "Performance", en: "Performance" }, value: "100" },
      { label: { pl: "SEO", en: "SEO" }, value: "100" },
      { label: { pl: "Accessibility", en: "Accessibility" }, value: "100" },
    ],
    note: {
      pl: "Wynik mierzony na produkcji, nie na makiecie",
      en: "Measured in production, not on a mockup",
    },
  },
  "katalogi-firm": {
    title: { pl: "Widoczność lokalna", en: "Local visibility" },
    rows: [
      { label: { pl: "Spójność danych NAP", en: "NAP data consistency" }, value: "100%" },
      { label: { pl: "Wizytówka Google", en: "Google Business Profile" }, value: "95%" },
      { label: { pl: "Cytowania w katalogach", en: "Directory citations" }, value: "84%" },
    ],
    note: {
      pl: "Zasięg: katalogi branżowe i lokalne",
      en: "Reach: industry and local directories",
    },
  },
  "automatyzacje-ai": {
    title: { pl: "Odciążenie zespołu", en: "Workload removed" },
    rows: [
      { label: { pl: "Lead routing", en: "Lead routing" }, value: "90%" },
      { label: { pl: "Obsługa maili", en: "Email handling" }, value: "70%" },
      { label: { pl: "Obieg dokumentów", en: "Document flow" }, value: "55%" },
    ],
    note: {
      pl: "Udział pracy przejętej przez automat",
      en: "Share of work taken over by automation",
    },
  },
  "agenci-ai-n8n": {
    title: { pl: "Agent — zakres", en: "Agent — scope" },
    rows: [
      { label: { pl: "Dostępność", en: "Availability" }, value: "24/7" },
      { label: { pl: "Kwalifikacja leadów", en: "Lead qualification" }, value: "88%" },
      { label: { pl: "Wiedza firmowa (RAG)", en: "Company knowledge (RAG)" }, value: "96%" },
    ],
    note: {
      pl: "Self-hosted lub w chmurze — bez vendor lock-in",
      en: "Self-hosted or cloud — no vendor lock-in",
    },
  },
  cyberbezpieczenstwo: {
    title: { pl: "Zgodność i hardening", en: "Compliance and hardening" },
    rows: [
      { label: { pl: "Backupy 3-2-1", en: "3-2-1 backups" }, value: "100%" },
      { label: { pl: "Hardening serwerów", en: "Server hardening" }, value: "96%" },
      { label: { pl: "RODO / NIS2", en: "GDPR / NIS2" }, value: "90%" },
    ],
    note: {
      pl: "Audyt, wdrożenie poprawek, monitoring",
      en: "Audit, remediation, monitoring",
    },
  },
  "narzedzia-marketingowe": {
    title: { pl: "Platforma — moduły", en: "Platform — modules" },
    rows: [
      { label: { pl: "Monitoring pozycji", en: "Rank tracking" }, value: "100%" },
      { label: { pl: "Raporty white-label", en: "White-label reports" }, value: "100%" },
      { label: { pl: "Autopublikacja social", en: "Social auto-posting" }, value: "85%" },
    ],
    note: {
      pl: "Dla agencji i zespołów marketingu",
      en: "For agencies and marketing teams",
    },
  },
};
