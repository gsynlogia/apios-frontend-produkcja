import { errorConfigs } from "@/components/ui/error-configs";
import { ErrorPage } from "@/components/ui/error-page";
import { Providers } from "./Providers";
import "./globals.css";

/**
 * Globalny 404 (URL nie pasuje do zadnej route).
 * MUSI miec wlasne `<html>/<body>` bo root layout jest pass-through (Faza 4 i18n).
 * Lokalizowane 404 (z `notFound()` w route-ach) obslugiwane przez `[locale]/not-found.tsx`.
 */
export default function GlobalNotFound() {
  return (
    <html lang="pl">
      <body>
        <Providers>
          <ErrorPage
            {...errorConfigs[404]}
            showHomeButton
            showBackButton
          />
        </Providers>
      </body>
    </html>
  );
}
