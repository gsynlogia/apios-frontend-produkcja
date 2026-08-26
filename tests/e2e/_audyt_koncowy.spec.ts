import { expect, test } from "@playwright/test";
import fs from "node:fs";

/** Audyt tymczasowy — plik jest kasowany po zakończeniu. */

const ZRZUTY =
  "/private/tmp/claude-501/-Users-szymon-projects-apios/b0bbc726-180d-4129-b510-2b52fecb3dbd/scratchpad/audyt";

const ADRESY = ["/", "/kontakt", "/oferta/seo"] as const;
const nazwa = (adres: string) => (adres === "/" ? "home" : adres.replace(/\//g, "-").slice(1));

test.use({ baseURL: "https://apios.pl" });

const zapisz = (plik: string, dane: unknown) => {
  fs.writeFileSync(`${ZRZUTY}/${plik}`, JSON.stringify(dane, null, 2));
};

/** Przewija całą stronę, żeby wymusić doczytanie obrazów `loading="lazy"`. */
async function doczytaj(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    const krok = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += krok) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });
  await page.waitForTimeout(800);
}

test("A. kompozycja 1440", async ({ page }) => {
  test.setTimeout(240_000);
  const raport: Record<string, unknown> = {};

  for (const adres of ADRESY) {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(adres, { waitUntil: "networkidle" });
    await doczytaj(page);

    await page.screenshot({ path: `${ZRZUTY}/A-${nazwa(adres)}-pelna.png`, fullPage: true });

    // Geometria każdej postaci względem viewportu, kontenera i sąsiada z lewej.
    const dane = await page.evaluate(() => {
      const wynik: unknown[] = [];
      const obrazy = Array.from(
        document.querySelectorAll('img[src*="/images/postacie/"]'),
      ) as HTMLImageElement[];
      for (const img of obrazy) {
        const opakowanie = img.closest("div[aria-hidden='true']") as HTMLElement | null;
        const box = opakowanie?.getBoundingClientRect() ?? img.getBoundingClientRect();
        const imgBox = img.getBoundingClientRect();
        const rodzic = opakowanie?.parentElement as HTMLElement | null;
        const rodzicBox = rodzic?.getBoundingClientRect();
        const styl = getComputedStyle(img);
        // Realny obszar rysunku wewnątrz elementu (object-contain).
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        const skala = Math.min(imgBox.width / nw, imgBox.height / nh);
        const rysunek = { w: nw * skala, h: nh * skala };
        wynik.push({
          src: img.currentSrc || img.src,
          widoczny: box.width > 0 && box.height > 0,
          box: { x: Math.round(box.x), y: Math.round(box.y), w: Math.round(box.width), h: Math.round(box.height) },
          rysunek: { w: Math.round(rysunek.w), h: Math.round(rysunek.h) },
          naturalne: { w: nw, h: nh },
          odbicie: styl.transform,
          rodzic: rodzicBox
            ? {
                x: Math.round(rodzicBox.x),
                w: Math.round(rodzicBox.width),
                h: Math.round(rodzicBox.height),
              }
            : null,
          // wystaje poza viewport?
          pozaEkranem: box.right > window.innerWidth + 1 || box.left < -1,
        });
      }
      // Kolumny tekstu w sekcji z postacią.
      const naglowki = Array.from(document.querySelectorAll("main h2")).map((h) => {
        const b = h.getBoundingClientRect();
        return {
          tekst: (h.textContent ?? "").slice(0, 60),
          x: Math.round(b.x),
          y: Math.round(b.y + window.scrollY),
          prawa: Math.round(b.right),
          w: Math.round(b.width),
        };
      });
      return { postacie: wynik, naglowki, szerokoscOkna: window.innerWidth };
    });
    raport[adres] = dane;

    // Zrzut sekcji z postacią (pas / kolumna kontaktu).
    const postacie = page.locator('main img[src*="/images/postacie/"]');
    const ile = await postacie.count();
    for (let i = 0; i < ile; i++) {
      const p = postacie.nth(i);
      if (!(await p.isVisible())) continue;
      await p.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      const sekcja = p.locator("xpath=ancestor::section[1] | xpath=ancestor::div[contains(@class,'rounded-xl')][1]").first();
      try {
        await sekcja.screenshot({ path: `${ZRZUTY}/A-${nazwa(adres)}-sekcja-${i}.png` });
      } catch {
        const b = await p.boundingBox();
        if (b) {
          await page.screenshot({
            path: `${ZRZUTY}/A-${nazwa(adres)}-sekcja-${i}.png`,
            clip: {
              x: Math.max(0, b.x - 700),
              y: Math.max(0, b.y - 80),
              width: Math.min(1440, b.width + 780),
              height: Math.min(900, b.height + 160),
            },
          });
        }
      }
    }
  }
  zapisz("A-kompozycja.json", raport);
});

test("B. anatomia postaci", async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const zebrane: string[] = [];

  for (const adres of ADRESY) {
    await page.goto(adres, { waitUntil: "networkidle" });
    await doczytaj(page);
    const postacie = page.locator('main img[src*="/images/postacie/"]');
    const ile = await postacie.count();
    for (let i = 0; i < ile; i++) {
      const p = postacie.nth(i);
      if (!(await p.isVisible())) continue;
      await p.scrollIntoViewIfNeeded();
      await page.waitForTimeout(400);
      const src = await p.getAttribute("src");
      const plik = `${ZRZUTY}/B-${nazwa(adres)}-${i}-${(src ?? "").split("/").pop()?.replace(".png", "")}.png`;
      await p.screenshot({ path: plik });
      zebrane.push(plik);
      // Kadr z powiększeniem: sam element w skali 3× przez CSS zoom.
      const box = await p.boundingBox();
      if (box) {
        await page.screenshot({
          path: plik.replace(".png", "-otoczenie.png"),
          clip: {
            x: Math.max(0, box.x - 40),
            y: Math.max(0, box.y - 20),
            width: Math.min(1440 - Math.max(0, box.x - 40), box.width + 80),
            height: Math.min(1000 - Math.max(0, box.y - 20), box.height + 40),
          },
        });
      }
    }
  }
  zapisz("B-lista.json", zebrane);
});

test("C. RWD", async ({ page }) => {
  test.setTimeout(300_000);
  const SZEROKOSCI = [360, 414, 768, 1024, 1440];
  const raport: unknown[] = [];

  for (const w of SZEROKOSCI) {
    for (const adres of ADRESY) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(adres, { waitUntil: "networkidle" });
      await doczytaj(page);

      const pomiar = await page.evaluate(() => {
        const de = document.documentElement;
        const nadmiar = de.scrollWidth - de.clientWidth;
        // Elementy realnie wystające poza prawą krawędź.
        const winowajcy: string[] = [];
        if (nadmiar > 1) {
          for (const el of Array.from(document.querySelectorAll("body *"))) {
            const b = el.getBoundingClientRect();
            if (b.width === 0 || b.height === 0) continue;
            if (b.right > de.clientWidth + 1 || b.left < -1) {
              const e = el as HTMLElement;
              winowajcy.push(
                `${e.tagName.toLowerCase()}.${(e.className || "").toString().slice(0, 60)} [${Math.round(b.left)}..${Math.round(b.right)}]`,
              );
            }
          }
        }
        const postacie = Array.from(
          document.querySelectorAll('img[src*="/images/postacie/"]'),
        ).filter((el) => {
          const b = el.getBoundingClientRect();
          return b.width > 0 && b.height > 0;
        }).length;
        const wszystkiePostacie = document.querySelectorAll('img[src*="/images/postacie/"]').length;
        return {
          nadmiar,
          winowajcy: winowajcy.slice(0, 8),
          postacieWidoczne: postacie,
          postacieWDom: wszystkiePostacie,
          wysokoscStrony: de.scrollHeight,
        };
      });

      // Pas dostępności po przewinięciu 1200 px.
      await page.evaluate(() => window.scrollTo(0, 1200));
      await page.waitForTimeout(500);
      const belka = await page.evaluate(() => {
        const el = document.querySelector("[role='toolbar']");
        if (!el) return { istnieje: false };
        const b = el.getBoundingClientRect();
        return {
          istnieje: true,
          y: Math.round(b.y),
          h: Math.round(b.height),
          widocznaPoPrzewinieciu: b.y >= -1 && b.y < window.innerHeight,
        };
      });
      await page.screenshot({
        path: `${ZRZUTY}/C-${w}-${nazwa(adres)}-przewiniete.png`,
      });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${ZRZUTY}/C-${w}-${nazwa(adres)}-gora.png` });

      raport.push({ szerokosc: w, adres, ...pomiar, belka });
    }
  }
  zapisz("C-rwd.json", raport);
  const zle = (raport as { nadmiar: number }[]).filter((r) => r.nadmiar > 1);
  expect(zle, JSON.stringify(zle, null, 2)).toEqual([]);
});

test("D. znak AI", async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  const raport: unknown[] = [];

  for (const adres of ADRESY) {
    await page.goto(adres, { waitUntil: "networkidle" });
    await doczytaj(page);

    const dane = await page.evaluate(() => {
      const wynik: unknown[] = [];
      const znaki = Array.from(document.querySelectorAll(".apios-znak-ai"));
      for (const z of znaki) {
        const zb = z.getBoundingClientRect();
        const kadr = z.parentElement as HTMLElement | null;
        const kb = kadr?.getBoundingClientRect();
        const stylKadru = kadr ? getComputedStyle(kadr) : null;
        const img = kadr?.querySelector("img") as HTMLImageElement | null;
        wynik.push({
          rodzic: kadr ? `${kadr.tagName.toLowerCase()}.${(kadr.className || "").toString().slice(0, 70)}` : null,
          obraz: img ? (img.currentSrc || img.src).split("/").slice(-2).join("/") : null,
          znakBox: { x: Math.round(zb.x), y: Math.round(zb.y), w: Math.round(zb.width), h: Math.round(zb.height) },
          widoczny: zb.width > 0 && zb.height > 0,
          zaokraglenie: stylKadru?.borderRadius ?? null,
          przycinanie: stylKadru?.overflow ?? null,
          odKrawedziLewej: kb ? Math.round(zb.left - kb.left) : null,
          odKrawedziDolnej: kb ? Math.round(kb.bottom - zb.bottom) : null,
          // Odległość od rysunku postaci (object-contain zostawia puste marginesy).
          poza: kb ? zb.left < kb.left - 1 || zb.bottom > kb.bottom + 1 : null,
        });
      }
      // Wszystkie obrazy w main + hero.
      const obrazy = Array.from(document.querySelectorAll("img")).map((img) => {
        const b = img.getBoundingClientRect();
        const rodzic = img.closest("div,figure,picture") as HTMLElement | null;
        const maZnak = !!rodzic?.parentElement?.querySelector(".apios-znak-ai") ||
          !!rodzic?.querySelector(".apios-znak-ai") ||
          !!img.closest("[class]")?.parentElement?.querySelector(".apios-znak-ai");
        return {
          src: (img.currentSrc || img.src).split("/").slice(-2).join("/"),
          widoczny: b.width > 0 && b.height > 0,
          w: Math.round(b.width),
          h: Math.round(b.height),
          maZnak,
        };
      });
      return { znaki: wynik, obrazy };
    });
    raport.push({ adres, ...dane });

    // Zrzut samych znaków w powiększeniu.
    const znaki = page.locator("main .apios-znak-ai");
    const ile = await znaki.count();
    for (let i = 0; i < Math.min(ile, 8); i++) {
      const z = znaki.nth(i);
      if (!(await z.isVisible())) continue;
      await z.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      const b = await z.boundingBox();
      if (!b) continue;
      await page.screenshot({
        path: `${ZRZUTY}/D-${nazwa(adres)}-znak-${i}.png`,
        clip: {
          x: Math.max(0, b.x - 60),
          y: Math.max(0, b.y - 40),
          width: Math.min(240, 1440 - Math.max(0, b.x - 60)),
          height: Math.min(120, 1000 - Math.max(0, b.y - 40)),
        },
      });
    }
  }
  zapisz("D-znak-ai.json", raport);
});
