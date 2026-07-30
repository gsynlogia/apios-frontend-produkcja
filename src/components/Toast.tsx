"use client";

import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { useEffect } from "react";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: (id: string) => void;
  duration?: number;
}

/**
 * Powiadomienie toast w marce APIOS (monochrom: ciemny blok ink + biały tekst).
 * Rozróżnienie success / error / info wyłącznie ikoną — zero kolorów akcentowych
 * (wytyczna marki: czerń + biel).
 */
export function Toast({ id, message, type, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onClose]);

  const getIcon = () => {
    switch (type) {
      case "error":
        return <XCircle size={20} />;
      case "info":
        return <Info size={20} />;
      default:
        return <CheckCircle size={20} />;
    }
  };

  return (
    <div
      className="bg-[#0a0e1a] text-white border-2 border-white/15 p-3 sm:p-4 mb-3 w-full sm:min-w-[320px] sm:max-w-md flex items-center justify-between animate-slide-in"
    >
      <div className="flex items-center gap-3">
        {getIcon()}
        <span className="text-sm">{message}</span>
      </div>
      <button
        onClick={() => onClose(id)}
        className="text-white hover:opacity-70 transition-opacity cursor-pointer ml-4"
        aria-label="Zamknij powiadomienie"
      >
        <X size={18} />
      </button>
    </div>
  );
}
