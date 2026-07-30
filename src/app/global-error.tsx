"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="pl">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="text-center px-4">
            <span className="text-8xl font-bold text-blue-900/20 block mb-4">
              500
            </span>
            <h1 className="text-2xl font-bold mb-4">
              Wystąpił krytyczny błąd
            </h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Przepraszamy za niedogodności. Spróbuj odświeżyć stronę lub wróć
              później.
            </p>
            <button
              onClick={reset}
              className="bg-blue-900 text-white px-6 py-3 hover:bg-blue-800 transition-colors"
            >
              Spróbuj ponownie
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
