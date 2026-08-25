import type { Offer } from "../types";
import { offerAgenciAiN8n } from "./agenci-ai-n8n";
import { offerAutomatyzacjeAi } from "./automatyzacje-ai";
import { offerCyberbezpieczenstwo } from "./cyberbezpieczenstwo";
import { offerEKonsultacja } from "./e-konsultacja";
import { offerKatalogiFirm } from "./katalogi-firm";
import { offerNarzedziaMarketingowe } from "./narzedzia-marketingowe";
import { offerSeo } from "./seo";
import { offerStronyInternetowe } from "./strony-internetowe";

/** Kolejność = kolejność na stronie /oferta i w mega-menu. */
export const OFFERS: Offer[] = [
  offerSeo,
  offerStronyInternetowe,
  offerKatalogiFirm,
  offerAutomatyzacjeAi,
  offerAgenciAiN8n,
  offerCyberbezpieczenstwo,
  offerNarzedziaMarketingowe,
  offerEKonsultacja,
];

export const OFFER_SLUGS = OFFERS.map((o) => o.slug);

export function getOffer(slug: string): Offer | undefined {
  return OFFERS.find((o) => o.slug === slug);
}
