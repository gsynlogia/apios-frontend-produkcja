import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Contact } from "@/components/Contact";
import { firmaZNip, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const pl = locale === "pl";
  return {
    title: pl ? "Kontakt" : "Contact",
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
    <section className="bg-page py-14 lg:py-20">
      <div className="mx-auto w-full max-w-[var(--apios-content)] px-[var(--apios-gutter)]">
        <div className="max-w-[52ch]">
          <h1 className="text-[clamp(28px,3.2vw,44px)]">{UI.contactTitle[locale]}</h1>
          <p className="mt-4 text-[clamp(15.5px,1.2vw,18px)] text-ink-2">
            {UI.contactLead[locale]}
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <Contact locale={locale} />
        </div>

        <p className="mt-10 text-xs text-ink-3">
          {firmaZNip()} · {adresJednolinijkowy()}
        </p>
      </div>
    </section>
  );
}
