import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Contact } from "@/components/Contact";
import { firmaZNip, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Kontakt — APIOS" : "Contact — APIOS",
    description: pl
      ? "Skontaktuj się z APIOS. Bezpłatna konsultacja i wstępna wycena w 24h."
      : "Get in touch with APIOS. Free consultation and an initial quote within 24h.",
    alternates: { canonical: pl ? "/kontakt" : "/en/kontakt" },
  };
}

export default async function KontaktPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <section className="py-14 lg:py-20 bg-page">
      <div className="mx-auto w-full max-w-[var(--apios-content)] px-[var(--apios-gutter)]">
        <Contact locale={locale} />
        <p className="text-xs text-ink-3 mt-10">{firmaZNip()} · {adresJednolinijkowy()}</p>
      </div>
    </section>
  );
}
