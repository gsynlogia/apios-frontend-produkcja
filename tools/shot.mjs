/**
 * Zrzuty ekranu stron APIOS — narzędzie deweloperskie do weryfikacji wizualnej.
 *
 * Użycie (z katalogu `frontend`):
 *   node tools/shot.mjs <adres> <katalog wyjściowy> [desktop|mobile|tablet]
 *
 * Przykład:
 *   node tools/shot.mjs http://localhost:3040 /tmp/apios desktop
 *
 * Dlaczego dokłada styl wyłączający animacje: sekcje pojawiają się przy
 * przewijaniu (oś czasu przewijania w CSS). Przy zrzucie CAŁEJ strony
 * przeglądarka rozciąga okno na wysokość dokumentu i animacje nie dochodzą
 * do końca zakresu — na obrazku zostałyby puste sekcje, mimo że w normalnym
 * oknie wszystko jest widoczne.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3040";
const outDir = process.argv[3] || "/tmp/apios-shot";
const mode = process.argv[4] || "desktop";

const PAGES = [
  ["home", "/"],
  ["oferta", "/oferta"],
  ["oferta-seo", "/oferta/seo"],
  ["oferta-cyber", "/oferta/cyberbezpieczenstwo"],
  ["realizacje", "/realizacje"],
  ["blog", "/blog"],
  ["o-nas", "/o-nas"],
  ["kontakt", "/kontakt"],
  ["mapa-strony", "/mapa-strony"],
];

const VIEWPORTS = {
  mobile: { width: 390, height: 844 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
};

const SETTLE_ANIMATIONS =
  "*,*::before,*::after{animation-timeline:auto !important;animation-duration:1ms !important;" +
  "animation-fill-mode:forwards !important;transition:none !important}";

mkdirSync(outDir, { recursive: true });

// Systemowy Chrome zamiast przeglądarki Playwrighta: pobranie tej drugiej
// bywa zablokowane, a do zrzutów wystarczy dowolny silnik Chromium.
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  viewport: VIEWPORTS[mode] ?? VIEWPORTS.desktop,
  deviceScaleFactor: 1,
});
const page = await context.newPage();

const problems = [];
page.on("response", (response) => {
  if (response.status() >= 400) {
    problems.push(`${response.status()} ${response.url()}`);
  }
});
page.on("pageerror", (error) => problems.push(`BŁĄD STRONY ${error.message}`));

for (const [name, path] of PAGES) {
  try {
    await page.goto(base + path, { waitUntil: "networkidle", timeout: 45000 });
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.7;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.addStyleTag({ content: SETTLE_ANIMATIONS });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${outDir}/${name}-${mode}.png`, fullPage: true });
    console.log(`OK  ${name} (${path})`);
  } catch (error) {
    console.log(`BŁĄD ${name} (${path}): ${error.message}`);
  }
}

if (problems.length > 0) {
  console.log("\n=== PROBLEMY ===");
  [...new Set(problems)].forEach((problem) => console.log(problem));
} else {
  console.log("\n=== Brak błędów zasobów i błędów strony ===");
}

await browser.close();
