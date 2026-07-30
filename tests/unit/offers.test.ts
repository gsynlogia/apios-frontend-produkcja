import type { Offer } from "@/content/types";
import { OfferRepository, OfferView } from "@/domain/offers";

/** Minimalna oferta — test sprawdza model, nie treść serwisu. */
function makeOffer(slug: string, number: string): Offer {
  return {
    slug,
    icon: "Search",
    number,
    accent: "primary",
    title: { pl: `Tytuł ${slug}`, en: `Title ${slug}` },
    tagline: { pl: `Hasło ${slug}`, en: `Tagline ${slug}` },
    shortDescription: { pl: `Opis ${slug}`, en: `Description ${slug}` },
    intro: { pl: "", en: "" },
    metaTitle: { pl: "", en: "" },
    metaDesc: { pl: "", en: "" },
    forWhom: [],
    features: [
      { icon: "Search", title: { pl: "Audyt", en: "Audit" }, desc: { pl: "", en: "" } },
      { icon: "Search", title: { pl: "Content", en: "Content" }, desc: { pl: "", en: "" } },
      { icon: "Search", title: { pl: "Linki", en: "Links" }, desc: { pl: "", en: "" } },
    ],
    steps: [],
    packages: [],
    faq: [],
  };
}

const OFFERS: Offer[] = [makeOffer("seo", "01"), makeOffer("strony", "02"), makeOffer("katalogi", "03")];

describe("OfferView", () => {
  const view = new OfferView(OFFERS[0], "pl");

  it("powinien zbudować adres oferty ze slugu", () => {
    expect(view.href).toBe("/oferta/seo");
  });

  it("powinien zwrócić treść w wybranym języku", () => {
    expect(view.title).toBe("Tytuł seo");
    expect(new OfferView(OFFERS[0], "en").title).toBe("Title seo");
  });

  it("powinien udostępnić numer, slug i ikonę oferty", () => {
    expect(view.number).toBe("01");
    expect(view.slug).toBe("seo");
    expect(view.icon).toBe("Search");
  });

  it("powinien zwrócić hasło i krótki opis", () => {
    expect(view.tagline).toBe("Hasło seo");
    expect(view.shortDescription).toBe("Opis seo");
  });

  it("powinien zwrócić nazwy elementów oferty przycięte do limitu", () => {
    expect(view.featureTitles(2)).toEqual(["Audyt", "Content"]);
  });

  it("powinien zwrócić wszystkie elementy, gdy limit je przekracza", () => {
    expect(view.featureTitles(10)).toHaveLength(3);
  });

  it("powinien zwrócić pustą listę dla limitu zerowego lub ujemnego", () => {
    expect(view.featureTitles(0)).toEqual([]);
    expect(view.featureTitles(-3)).toEqual([]);
  });
});

describe("OfferRepository", () => {
  const repo = new OfferRepository(OFFERS);

  it("powinien zwrócić wszystkie oferty w kolejności z danych", () => {
    expect(repo.all("pl").map((o) => o.slug)).toEqual(["seo", "strony", "katalogi"]);
  });

  it("powinien podać liczbę ofert", () => {
    expect(repo.size).toBe(3);
  });

  it("powinien znaleźć ofertę po slugu", () => {
    expect(repo.findBySlug("strony", "pl")?.title).toBe("Tytuł strony");
  });

  it("powinien zwrócić brak wyniku dla nieznanego slugu", () => {
    expect(repo.findBySlug("nie-ma", "pl")).toBeUndefined();
  });

  it("powinien wskazać pierwszą ofertę jako wyróżnioną", () => {
    expect(repo.featured("pl")?.slug).toBe("seo");
  });

  it("powinien zwrócić pozostałe oferty bez wyróżnionej", () => {
    expect(repo.rest("pl").map((o) => o.slug)).toEqual(["strony", "katalogi"]);
  });

  it("powinien poradzić sobie z pustą listą ofert", () => {
    const pusty = new OfferRepository([]);
    expect(pusty.featured("pl")).toBeUndefined();
    expect(pusty.rest("pl")).toEqual([]);
    expect(pusty.size).toBe(0);
  });
});
