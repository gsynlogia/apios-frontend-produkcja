"use client";

import { useEffect } from "react";
import { ErrorPage, errorConfigs } from "@/components/ui/error-page";
import { Providers } from "./Providers";
import "./globals.css";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Globalny error boundary (uncaught error w drzewie route).
 * MUSI miec wlasne `<html>/<body>` bo root layout jest pass-through (Faza 4 i18n).
 * Lokalizowany error obslugiwany przez `[locale]/error.tsx`.
 */
export default function GlobalError({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <html lang="pl">
      <body>
        <Providers>
          <ErrorPage
            {...errorConfigs[500]}
            showHomeButton
            showRefreshButton
            actions={[
              {
                label: "Spróbuj ponownie",
                onClick: reset,
                variant: "secondary",
              },
            ]}
          />
        </Providers>
      </body>
    </html>
  );
}
