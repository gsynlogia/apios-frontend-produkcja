"use client";

import { Home, ArrowLeft, RefreshCw, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { forwardRef, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ErrorPageAction {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
}

export interface ErrorPageProps extends HTMLAttributes<HTMLElement> {
  code: string | number;
  title: string;
  description: string;
  actions?: ErrorPageAction[];
  showHomeButton?: boolean;
  showBackButton?: boolean;
  showRefreshButton?: boolean;
}

const defaultActions = {
  home: { label: "Strona główna", href: "/", icon: <Home size={18} /> },
  back: { label: "Wróć", icon: <ArrowLeft size={18} /> },
  refresh: { label: "Odśwież", icon: <RefreshCw size={18} /> },
};

export const ErrorPage = forwardRef<HTMLElement, ErrorPageProps>(
  (
    {
      className,
      code,
      title,
      description,
      actions = [],
      showHomeButton = true,
      showBackButton = false,
      showRefreshButton = false,
      ...props
    },
    ref,
  ) => {
    const handleBack = () => typeof window !== "undefined" && window.history.back();
    const handleRefresh = () => typeof window !== "undefined" && window.location.reload();

    const allActions: ErrorPageAction[] = [
      ...actions,
      ...(showHomeButton ? [{ ...defaultActions.home, variant: "primary" as const }] : []),
      ...(showBackButton ? [{ ...defaultActions.back, onClick: handleBack, variant: "secondary" as const }] : []),
      ...(showRefreshButton ? [{ ...defaultActions.refresh, onClick: handleRefresh, variant: "secondary" as const }] : []),
    ];

    return (
      <section ref={ref} className={cn("min-h-[60vh] flex items-center bg-page", className)} {...props}>
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
          <AlertTriangle size={44} className="mx-auto text-ink-3 mb-4" strokeWidth={1.5} />
          <span className="block font-display text-7xl lg:text-8xl text-line-2 font-medium">{code}</span>
          <h1 className="text-2xl lg:text-3xl text-ink mt-2 mb-4">{title}</h1>
          <p className="text-ink-3 max-w-md mx-auto mb-8">{description}</p>
          {allActions.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3">
              {allActions.map((action, idx) =>
                action.href ? (
                  <Link key={idx} href={action.href} className="inline-flex items-center justify-center gap-2 rounded-md border border-line-2 bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 ease-apios hover:border-ink">
                    {action.icon}
                    {action.label}
                  </Link>
                ) : (
                  <button key={idx} onClick={action.onClick} className="inline-flex items-center justify-center gap-2 rounded-md border border-line-2 bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 ease-apios hover:border-ink">
                    {action.icon}
                    {action.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </section>
    );
  },
);

ErrorPage.displayName = "ErrorPage";

export { errorConfigs } from "./error-configs";
