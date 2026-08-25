import { HeroBg } from "./HeroBg";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";

export interface PageHeroProps {
  /** Nadtytuł — krótka etykieta nad nagłówkiem strony. */
  eyebrow?: string;
  title: string;
  /** Zdanie wprowadzające pod nagłówkiem. */
  lead?: string;
  /**
   * Slug fotografii w tle (bez przedrostka `slide-`). Zdjęcie wchodzi tylko
   * na szerokich ekranach i tylko po prawej stronie, pod maską wygaszającą je
   * w stronę tekstu — tak samo jak w sekcji otwierającej strony głównej.
   */
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

/**
 * Nagłówek podstrony — nadtytuł, `<h1>` i zdanie wprowadzające.
 *
 * Powód obecności: każda podstrona zaczyna się tak samo. Gdyby każda budowała
 * ten pas osobno, rozmiary nagłówków i odstępy zaczęłyby się rozjeżdżać między
 * ekranami — a różnicę kilku pikseli widać od razu po przejściu z jednej strony
 * na drugą.
 *
 * Pas stoi na tym samym gradiencie co sekcja otwierająca strony głównej.
 * Wcześniej był płaską bielą i po wejściu z ciepłej strony głównej sprawiał
 * wrażenie, jakby podstrona należała do innego serwisu.
 */
export function PageHero({ eyebrow, title, lead, image, imageAlt = "", children }: PageHeroProps) {
  return (
    <section className="apios-hero-surface relative border-b border-line">
      {image ? (
        <div aria-hidden={imageAlt === "" ? "true" : undefined} className="apios-hero-photo">
          <HeroBg
            slug={image}
            alt={imageAlt}
            priority
            znakStrona="prawa"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      ) : null}

      <Container className="relative py-[clamp(48px,6vw,88px)]">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}

        <h1 className="mt-5 max-w-4xl text-[clamp(32px,4.4vw,60px)]">{title}</h1>

        {lead ? (
          <p className="mt-6 max-w-[62ch] text-[clamp(15.5px,1.2vw,19px)] text-ink-2">{lead}</p>
        ) : null}

        {children}
      </Container>
    </section>
  );
}
