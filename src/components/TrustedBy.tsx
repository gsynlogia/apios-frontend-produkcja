import { CLIENTS } from "@/content/sections";
import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Container } from "./ui/Container";

export interface TrustedByProps {
  locale: Locale;
}

/**
 * „Zaufali nam" — przesuwający się pasek nazw klientów.
 *
 * Ruch idzie wyłącznie przez `transform`, więc nie wywołuje przeliczania układu
 * i nie przesuwa niczego wokół. Drugi komplet nazw jest kopią wizualną (ukrytą
 * przed czytnikami ekranu) — bez niego pętla miałaby widoczną dziurę.
 */
export function TrustedBy({ locale }: TrustedByProps) {
  return (
    <section
      className="overflow-hidden border-b border-line bg-sunken py-9"
      aria-label={UI.clientsTitle[locale]}
    >
      <Container className="flex items-center gap-8">
        <p className="hidden shrink-0 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-3 sm:block">
          {UI.clientsTitle[locale]}
        </p>
        <div className="relative overflow-hidden">
          <div className="apios-marquee flex w-max gap-12">
            {CLIENTS.map((client) =>
              client.href === undefined ? (
                <span key={client.name} className="whitespace-nowrap text-[15px] text-ink-3">
                  {client.name}
                </span>
              ) : (
                <a
                  key={client.name}
                  href={client.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-[15px] text-ink-3 transition-colors duration-200 ease-apios hover:text-accent"
                >
                  {client.name}
                </a>
              ),
            )}
            {CLIENTS.map((client) => (
              <span
                key={`kopia-${client.name}`}
                aria-hidden="true"
                className="whitespace-nowrap text-[15px] text-ink-3"
              >
                {client.name}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
