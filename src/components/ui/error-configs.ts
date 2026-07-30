// Predefiniowane konfiguracje błędów HTTP
export const errorConfigs = {
  400: {
    code: 400,
    title: "Błąd żądania",
    description:
      "Twoje żądanie nie mogło zostać przetworzone. Sprawdź poprawność danych i spróbuj ponownie.",
  },
  401: {
    code: 401,
    title: "Brak autoryzacji",
    description:
      "Musisz się zalogować, aby uzyskać dostęp do tej strony.",
  },
  403: {
    code: 403,
    title: "Dostęp zabroniony",
    description:
      "Nie masz uprawnień do przeglądania tej strony. Skontaktuj się z administratorem.",
  },
  404: {
    code: 404,
    title: "Strona nie znaleziona",
    description:
      "Strona, której szukasz, nie istnieje lub została przeniesiona pod inny adres.",
  },
  500: {
    code: 500,
    title: "Błąd serwera",
    description:
      "Wystąpił nieoczekiwany błąd po stronie serwera. Pracujemy nad rozwiązaniem problemu.",
  },
  502: {
    code: 502,
    title: "Błąd bramy",
    description:
      "Serwer otrzymał nieprawidłową odpowiedź. Spróbuj ponownie za chwilę.",
  },
  503: {
    code: 503,
    title: "Usługa niedostępna",
    description:
      "Serwer jest tymczasowo niedostępny z powodu konserwacji lub przeciążenia.",
  },
} as const;

export type ErrorCode = keyof typeof errorConfigs;
