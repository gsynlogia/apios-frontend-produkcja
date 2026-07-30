"use client";

import { useEffect } from "react";
import { ErrorPage, errorConfigs } from "@/components/ui/error-page";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log błędu (bez zewnętrznego monitoringu — placeholder na przyszłość)
    console.error("Application error:", error);
  }, [error]);

  return (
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
  );
}
