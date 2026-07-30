import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/**
 * Locale-aware Link / redirect / usePathname / useRouter / getPathname.
 * Uzyj zamiast next/link gdy linkujesz miedzy lokalizacjami.
 */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
