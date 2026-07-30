import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Warianty przycisku.
 * `primary` — jedno główne działanie na ekranie (wypełniony akcentem).
 * `secondary` — działanie towarzyszące (biały z kreską).
 * `onDeep` — odpowiednik `secondary` na ciemnym granacie.
 * `quiet` — odnośnik tekstowy ze strzałką, bez tła.
 */
export type ButtonVariant = "primary" | "secondary" | "onDeep" | "quiet";

interface ButtonBaseProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

export interface ButtonLinkProps extends ButtonBaseProps {
  /** Adres wewnętrzny (obsługiwany przez routing językowy). */
  href: string;
  /** Adres zewnętrzny lub protokół `tel:` / `mailto:` — omija routing. */
  external?: boolean;
  /**
   * Pobieranie strony docelowej z wyprzedzeniem. Domyślnie włączone.
   * Warto wyłączyć tam, gdzie strona docelowa ciągnie za sobą własną grafikę —
   * inaczej przeglądarka pobiera na telefonie obrazy, których nikt nie zobaczy.
   */
  prefetch?: boolean;
}

export interface ButtonActionProps extends ButtonBaseProps {
  type: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

const BASE =
  "inline-flex items-center justify-center gap-2 text-[14px] font-medium transition-colors duration-200 ease-apios";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "rounded-md bg-accent px-[18px] py-[11px] text-white hover:bg-accent-2",
  secondary:
    "rounded-md border border-line-2 bg-card px-[18px] py-[11px] text-ink hover:border-ink hover:text-ink",
  onDeep:
    "rounded-md border border-line-deep bg-transparent px-[18px] py-[11px] text-on-deep hover:bg-white/10",
  quiet: "text-accent hover:text-accent-2",
};

/**
 * Przycisk-odnośnik. Prowadzi do adresu — dlatego jest znacznikiem `<a>`,
 * a nie `<button>` udającym odnośnik: inaczej nie da się go otworzyć
 * w nowej karcie ani skopiować adresu, a czytnik ekranu zapowiada go błędnie.
 */
export function ButtonLink({
  children,
  href,
  external = false,
  prefetch = true,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  const classes = cn(BASE, VARIANT[variant], className);

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} prefetch={prefetch} className={classes}>
      {children}
    </Link>
  );
}

/**
 * Przycisk wykonujący działanie na stronie (wysłanie formularza, przełączenie).
 * Nigdy nie służy do nawigacji — od tego jest `ButtonLink`.
 */
export function ButtonAction({
  children,
  type,
  onClick,
  disabled = false,
  variant = "primary",
  className,
}: ButtonActionProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(BASE, VARIANT[variant], disabled && "cursor-not-allowed opacity-60", className)}
    >
      {children}
    </button>
  );
}
