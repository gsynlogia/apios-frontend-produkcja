import type { Locale, Offer } from "@/content/types";

/**
 * Model ofert w postaci związanej z językiem.
 *
 * Powód obecności: widoki sięgały po treść zapisem `offer.title[locale]`
 * i budowały adres jako `` `/oferta/${offer.slug}` `` w kilkunastu miejscach.
 * Każde takie miejsce to okazja do literówki i do rozjechania się adresów.
 * Model robi to raz.
 */

/** Oferta gotowa do wyświetlenia w jednym języku. */
export interface IOfferView {
  readonly slug: string;
  readonly number: string;
  readonly icon: string;
  readonly href: string;
  readonly title: string;
  readonly tagline: string;
  readonly shortDescription: string;
}

/** Bazowy segment adresu wszystkich ofert — jedno miejsce na tę decyzję. */
const OFFERS_PATH = "/oferta";

export class OfferView implements IOfferView {
  constructor(
    private readonly offer: Offer,
    private readonly locale: Locale,
  ) {}

  get slug(): string {
    return this.offer.slug;
  }

  get number(): string {
    return this.offer.number;
  }

  get icon(): string {
    return this.offer.icon;
  }

  get href(): string {
    return `${OFFERS_PATH}/${this.offer.slug}`;
  }

  get title(): string {
    return this.offer.title[this.locale];
  }

  get tagline(): string {
    return this.offer.tagline[this.locale];
  }

  get shortDescription(): string {
    return this.offer.shortDescription[this.locale];
  }

  /**
   * Nazwy kluczowych elementów oferty — do kafla wyróżnionego na stronie
   * głównej. Limit jest po stronie wywołującego, bo zależy od miejsca
   * w układzie, a nie od samej oferty.
   */
  featureTitles(limit: number): string[] {
    return this.offer.features.slice(0, Math.max(0, limit)).map((feature) => feature.title[this.locale]);
  }
}

/** Odczyt ofert. Zależność (lista ofert) wstrzykiwana przez konstruktor. */
export class OfferRepository {
  constructor(private readonly offers: readonly Offer[]) {}

  /** Wszystkie oferty w kolejności obowiązującej w serwisie. */
  all(locale: Locale): OfferView[] {
    return this.offers.map((offer) => new OfferView(offer, locale));
  }

  findBySlug(slug: string, locale: Locale): OfferView | undefined {
    const found = this.offers.find((offer) => offer.slug === slug);
    return found ? new OfferView(found, locale) : undefined;
  }

  /**
   * Oferta wyróżniona na stronie głównej — pierwsza z listy.
   * Kolejność listy jest świadomą decyzją redakcyjną, więc „pierwsza"
   * znaczy „najważniejsza" i nie wymaga osobnej flagi w danych.
   */
  featured(locale: Locale): OfferView | undefined {
    const [first] = this.offers;
    return first ? new OfferView(first, locale) : undefined;
  }

  /** Pozostałe oferty — te, które na stronie głównej idą do siatki kart. */
  rest(locale: Locale): OfferView[] {
    return this.offers.slice(1).map((offer) => new OfferView(offer, locale));
  }

  get size(): number {
    return this.offers.length;
  }
}
