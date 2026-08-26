/**
 * Znacznik wersji zasobów, doklejany do adresów zdjęć jako `?v=`.
 *
 * Powód obecności: zdjęcia leżą w pamięci przeglądarki rok, a ich nazwy nie
 * zawierają odcisku zawartości — po podmianie pliku adres zostaje ten sam
 * i przeglądarka nadal pokazuje stare zdjęcie. Człowiek musiałby odświeżyć
 * stronę z pominięciem pamięci podręcznej, czego nikt nie robi.
 *
 * Wartość ustala `next.config.ts` przy budowaniu i zmienia się z każdym
 * wdrożeniem, więc zwykłe odświeżenie wystarcza, żeby zobaczyć aktualną treść.
 */
export const WERSJA = process.env.WERSJA_ZASOBOW ?? "0";
