import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Składa listę klas CSS w jeden napis i rozstrzyga konflikty Tailwinda.
 *
 * Powód obecności: warianty komponentów dokładają klasy warunkowo, a wywołujący
 * może nadpisać dowolną z nich propsem `className`. Bez `twMerge` w atrybucie
 * lądowałyby dwie sprzeczne klasy tej samej rodziny (np. dwa różne `px-`)
 * i o wyniku decydowałaby kolejność w arkuszu, a nie intencja wywołującego.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
