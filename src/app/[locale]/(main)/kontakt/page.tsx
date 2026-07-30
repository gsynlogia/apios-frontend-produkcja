import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Providers } from "@/app/Providers";
import { Contact } from "@/components/Contact";
import { SITE } from "@/content/site";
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
        {/* Kontekst powiadomień obejmuje wyłącznie formularz — jako jedyny
            z niego korzysta. Opakowanie nim całego serwisu oznaczałoby
            wysyłanie tego kodu również na strony, które nic nie zgłaszają. */}
        <Providers>
          <Contact locale={locale} />
        </Providers>
        <p className="text-xs text-ink-3 mt-10">{SITE.name} · {SITE.address.street}, {SITE.address.zip} {SITE.address.city} · {SITE.nip}</p>
      </div>
    </section>
  );
}
