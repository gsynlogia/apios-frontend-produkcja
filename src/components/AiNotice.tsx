import type { Locale } from "@/content/types";
import { UI } from "@/content/ui";
import { Container } from "./ui/Container";

export interface AiNoticeProps {
  locale: Locale;
}

/**
 * Informacja, że treści i zdjęcia serwisu powstają przy wsparciu AI.
 *
 * Powód obecności: art. 50 aktu o sztucznej inteligencji (rozporządzenie UE
 * 2024/1689), obowiązujący od 2 sierpnia 2026. Przepis nakłada na publikującego
 * obowiązek JASNEGO UJAWNIENIA odbiorcy, że ogląda treść wytworzoną lub
 * przetworzoną przez system AI. Zdjęcia niosą dodatkowo oznaczenie czytelne
 * maszynowo (metadane pliku, `tools/watermark.mjs`) i znak na samym kadrze —
 * ta nota domyka ten sam obowiązek dla warstwy tekstowej.
 *
 * Umiejscowienie: LEWY dolny róg każdej podstrony, tuż nad stopką. Lewa strona
 * jest świadoma — Google znakuje swoje materiały po prawej, więc nasze
 * oznaczenie stoi po przeciwnej i nie da się go pomylić z cudzym.
 *
 * Wygląd celowo powściągliwy: rozmiar i kolor jak w drobnym druku stopki.
 * Przepis wymaga czytelności, nie krzyku — nota ma być do znalezienia i do
 * przeczytania, ale nie może być pierwszym, co widać na podstronie oferty.
 */
export function AiNotice({ locale }: AiNoticeProps) {
  return (
    <aside aria-label={UI.aiNoticeLabel[locale]} className="border-t border-line bg-page">
      <Container className="flex items-center gap-2 py-4">
        <IskraAI />
        <p className="text-[12.5px] leading-relaxed text-ink-3">{UI.aiNotice[locale]}</p>
      </Container>
    </aside>
  );
}

/**
 * Czteroramienna iskra — ten sam kształt, który znaczy zdjęcia.
 *
 * Powtórzony tutaj w JSX, bo `tools/watermark.mjs` buduje go jako napis SVG dla
 * biblioteki `sharp` w trakcie budowania obrazów, a nie w przeglądarce. Wspólny
 * moduł wymagałby wciągnięcia narzędzia buildowego do paczki serwisu — koszt
 * większy niż jedna ścieżka rysunku.
 */
function IskraAI() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="shrink-0 text-accent"
    >
      <path d="M12 2 Q13.6 10.4 22 12 Q13.6 13.6 12 22 Q10.4 13.6 2 12 Q10.4 10.4 12 2 Z" />
    </svg>
  );
}
