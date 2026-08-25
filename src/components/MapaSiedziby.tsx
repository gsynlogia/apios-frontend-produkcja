import { SITE, adresJednolinijkowy } from "@/content/site";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";

/** Ile stopni wokół pinezki obejmuje kadr mapy. Dobrane tak, żeby widać było
 *  ulicę z sąsiedztwem, a nie samo miasto z lotu ptaka. */
const ZASIEG_DLUGOSC = 0.006;
const ZASIEG_SZEROKOSC = 0.0025;

/**
 * Mapa OpenStreetMap z pinezką na siedzibie firmy.
 *
 * Świadomie zwykła ramka `iframe` z gotowym widokiem OSM, bez biblioteki mapowej:
 * strona nie dowozi wtedy ani kilobajta JavaScriptu, a mapa działa też z wyłączonymi
 * skryptami. Kafelki i atrybucję serwuje OpenStreetMap.
 */
export function MapaSiedziby({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const { lat, lon } = SITE.address.coords;

  const ramka = [
    lon - ZASIEG_DLUGOSC,
    lat - ZASIEG_SZEROKOSC,
    lon + ZASIEG_DLUGOSC,
    lat + ZASIEG_SZEROKOSC,
  ].join(",");

  const osadzona = `https://www.openstreetmap.org/export/embed.html?bbox=${ramka}&layer=mapnik&marker=${lat},${lon}`;
  const pelna = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=17/${lat}/${lon}`;

  return (
    <div>
      <h2 className="text-[clamp(20px,1.8vw,24px)]">{t("mapHeading")}</h2>

      <div className="mt-5 overflow-hidden rounded-lg border border-line bg-sunken shadow-card">
        <iframe
          src={osadzona}
          title={t("mapAria")}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[380px] w-full border-0 lg:h-[460px]"
        />
      </div>

      <p className="mt-4 text-[15px] text-ink-2">{adresJednolinijkowy()}</p>

      <a
        href={pelna}
        target="_blank"
        rel="noreferrer"
        className="mt-1.5 inline-block text-[15px] text-accent underline underline-offset-2 transition-colors duration-200 ease-apios hover:text-accent-2"
      >
        {t("mapOpen")}
      </a>
    </div>
  );
}
